"""Read GoatCounter aggregates only. Run from the repository root in GitHub Actions."""
from datetime import date, datetime, timedelta, timezone
import json, os, re, time
from pathlib import Path
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.parse import urlencode
from urllib.error import HTTPError, URLError
from collections import Counter

API = 'https://friendxian.goatcounter.com/api/v0/stats/'
START = date(2026, 12, 29)
TARGET = Path("assets/visitor/stats.json")

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None

def fetch(route, start, end, **extra):
    query = dict(start=start.isoformat()+'T00:00:00Z', end=end.isoformat()+'T23:59:59Z', **extra)
    token = os.environ.get('GOATCOUNTER_TOKEN', '').strip()
    if not token:
        raise SystemExit("Set the GOATCOUNTER_TOKEN repository secret first.")
    print(f"Reading stats/{route} {start} to {end}", flush=True)
    headers={
        'Authorization':'Bearer '+token, 'Content-Type':'application/json',
        'Accept':'application/json', 'User-Agent':'friendxian-visitor-map/1.1'}
    req = Request(API+route+'?'+urlencode(query, safe=':'), headers=headers)
    alternate=False
    for attempt in range(3):
        time.sleep([0.4, 3, 10][attempt])
        try:
            with build_opener(NoRedirect).open(req, timeout=30) as resp:
                data = json.load(resp)
            if not isinstance(data, dict) or 'stats' not in data or not isinstance(data['stats'], (list,type(None))):
                raise ValueError('Unexpected GoatCounter response')
            return data
        except HTTPError as error:
            kind = error.headers.get_content_type()
            print(f"stats/{route} HTTP {error.code} ({kind})", flush=True)
            if error.code==404:
                if not alternate and attempt < 2:
                    alternate=True
                    print("Retrying with UTC dates only",flush=True)
                    query.update(start=start.isoformat(),end=end.isoformat())
                    req=Request(API+route+'?'+urlencode(query),headers=headers)
                    continue
                check=Request(API.removesuffix('stats/')+'me',headers=headers)
                time.sleep(.5)
                try:
                    with build_opener(NoRedirect).open(check,timeout=15) as r:
                        print("Account check HTTP",r.status,r.headers.get_content_type(),flush=True)
                except HTTPError as exc:
                    print("Account check HTTP",exc.code,exc.headers.get_content_type(),flush=True)
                except (URLError,TimeoutError):
                    print("Account check unavailable",flush=True)
                raise SystemExit(f"stats/{route} returned 404. Previous data retained.") from None
            if error.code in (401,403):
                raise SystemExit("Check email verification, token, site and Read statistics permission.") from None
            if error.code!=429 and error.code<500:
                raise SystemExit("GoatCounter HTTP error %s" % error.code) from None
        except (URLError, TimeoutError):
            pass
    raise SystemExit("GoatCounter temporarily unavailable. Keeping the previous data.")

def number(value):
    if type(value) is not int or value<0:
        raise ValueError("Invalid aggregate")
    return value

def countries(start,end):
    offset=0
    result=Counter()
    while offset<1000:
        response=fetch('locations',start,end,limit=100,offset=offset)
        items=response['stats'] or []
        for item in items:
            code=(item.get('id') or '').upper().split('-')[0]
            if re.fullmatch('[A-Z]{2}',code) and code!='ZZ' and item['count']:
                result[code]+=number(item['count'])
        if not response.get('more'):
            return dict(sorted(result.items()))
        if not items:
            break
        offset+=len(items)
    raise ValueError("Invalid pagination")

def collect(today):
    first=today-timedelta(days=6)
    start=min(START,today)
    by_day=Counter()
    # Limit each request to one year. Only the most recent seven days are published individually.
    cursor=start
    while cursor<=today:
        end=min(today,date(cursor.year,12,31))
        data=fetch('total',cursor,end)
        for row in data['stats'] or []:
            day=date.fromisoformat(row['day'][:10])
            if cursor<=day<=end:
                by_day[day]+=number(row['daily'])
        if data.get('total',0)>0 and not any(cursor<=d<=end and c for d,c in by_day.items()):
            raise ValueError('No usable daily totals')
        cursor=end+timedelta(days=1)
    monthly=Counter()
    for day,count in by_day.items():
        monthly[day.isoformat()[:7]]+=count
    week=[by_day[first+timedelta(days=i)] for i in range(7)]
    return {'start':start.isoformat(),'through':today.isoformat(),
            'months':dict(sorted(monthly.items())), 'week':week,
            'all':countries(start,today),'recent':countries(first,today)}

if __name__=='__main__':
    data=collect(datetime.now(timezone.utc).date())
    TARGET.write_text(json.dumps(data,sort_keys=True,indent=2)+'\n',encoding='utf-8')
