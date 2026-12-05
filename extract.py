import json,sys,datetime as dt
d=json.load(open(sys.argv[1]))
people={p['id']:p['firstName']+' '+p['lastName'] for p in d['people']}
slots={s['id']:[(dt.datetime.fromtimestamp(s[k]/1000,dt.timezone.utc)+dt.timedelta(hours=2)).strftime('%m-%d %H:%M') for k in ['startDate','endDate']] for s in d['timeSlots']}
sessions=sorted([[*slots[s['timeSlotId']],s['name']] for s in d['sessions'] if s.get('timeSlotId') in slots])
papers=[]
for p in d['contents']:
 if not p.get('authors') or not p.get('abstract'):continue
 a=people.get(p['authors'][0]['personId'])
 if a:papers.append([a,p['title'],p['abstract'][:600],p.get('addons',{}).get('doi',{}).get('url','')])
json.dump([sessions,papers],open('dist/data.json','w'));print(len(sessions),len(papers),sessions[:1])
