from pathlib import Path
import json,hashlib,argparse,datetime
from zoneinfo import ZoneInfo
parser=argparse.ArgumentParser(description='Rebuild the standalone HTML curriculum preview from current source files.')
parser.add_argument('--root',type=Path);parser.add_argument('--overlay',type=Path);parser.add_argument('--as-of',default=None);args=parser.parse_args()
HERE=Path(__file__).resolve().parent
ROOT=args.root or HERE.parent
OVER=args.overlay
hashes={}
def read(rel):
 p=OVER/rel if OVER and (OVER/rel).is_file() else ROOT/rel
 b=p.read_bytes();hashes[rel]=hashlib.sha256(b).hexdigest();return json.loads(b)
full={};chapterfiles={}
for lev in ['a1','a2','b1','b2','c1']:
 rels={str(p.relative_to(ROOT)) for p in (ROOT/f'levels/{lev}/02-pilots').glob('*/data/*.json')}
 if OVER: rels.update(str(p.relative_to(OVER)) for p in (OVER/f'levels/{lev}/02-pilots').glob('*/data/*.json'))
 for rel in sorted(rels):
  d=read(rel)
  if d.get('schema_version')=='lc-lesson/0.2':full[d['id']]=(rel,d)
  elif d.get('schema_version')=='lc-chapter/0.2':chapterfiles[d['id']]=(rel,d)
revised={'A1-C03-L01', 'B1-C02-L05', 'B1-C01-L07', 'A1-C03-L07', 'A1-C03-L02', 'B1-C02-L03', 'B1-C01-L05', 'A1-C04-L06', 'A1-C03-L05', 'A1-C03-L04', 'B1-C02-L02', 'B1-C02-L04', 'A1-C02-L04', 'A1-C02-L03', 'A1-C01-L03', 'B1-C02-L01', 'A1-C01-L02', 'A1-C04-L02', 'A1-C03-L06', 'A1-C04-L01', 'A1-C03-L03'}
receipt=ROOT/'00-project/a1_a2_revision_batch1_installation_2026-10-25.json'
if receipt.exists():
 for f in json.loads(receipt.read_text())['files']:
  if '/02-pilots/' in f['path'] and '/data/' in f['path'] and 'lesson' in f['path']:
   revised.add(read(f['path'])['id'])
revised.update(['A1-C05-L01', 'A1-C05-L02', 'A1-C05-L03', 'A1-C05-L05', 'A1-C05-L06', 'A1-C07-L01', 'A1-C07-L02', 'A1-C07-L03', 'A1-C07-L04', 'A1-C07-L06', 'A1-C08-L01', 'A1-C08-L02', 'A1-C08-L03', 'A1-C08-L04', 'B1-C03-L01', 'B1-C03-L02', 'B1-C03-L03', 'B1-C03-L04', 'B1-C03-L05', 'B1-C03-L06'])
revised.update(['B1-C04-L01', 'B1-C04-L02', 'B1-C04-L03', 'B1-C04-L04', 'B1-C04-L05', 'B1-C04-L06', 'B1-C04-L07', 'B1-C05-L01', 'B1-C05-L02', 'B1-C05-L03', 'B1-C05-L04', 'B1-C05-L05', 'B1-C05-L06', 'B1-C06-L01', 'B1-C06-L02', 'B1-C06-L03', 'B1-C06-L04', 'B1-C06-L05', 'B1-C06-L06', 'B1-C06-L07'])
revised.update(['B1-C07-L01', 'B1-C07-L02', 'B1-C07-L03', 'B1-C07-L04', 'B1-C07-L05', 'B1-C07-L06', 'B1-C08-L01', 'B1-C08-L02', 'B1-C08-L03', 'B1-C08-L04', 'B1-C08-L05', 'B1-C08-L06', 'B1-C08-L07', 'B1-C09-L01', 'B1-C09-L02', 'B1-C09-L03', 'B1-C09-L04', 'B1-C09-L05', 'B1-C09-L06', 'B1-C10-L01', 'B1-C10-L02', 'B1-C10-L03', 'B1-C10-L04', 'B1-C10-L05', 'B1-C10-L06'])
revised.update(['B1-C11-L01', 'B1-C11-L02', 'B1-C11-L03', 'B1-C11-L04', 'B1-C11-L05', 'B1-C11-L06', 'B1-C11-L07', 'B1-C12-L01', 'B1-C12-L02', 'B1-C12-L03', 'B1-C12-L04', 'B1-C12-L05', 'B1-C12-L06', 'B1-C12-L07', 'B1-C12-L08', 'B1-C13-L01', 'B1-C13-L02', 'B1-C13-L03', 'B1-C13-L04', 'B1-C13-L05', 'B1-C13-L06', 'B1-C14-L01', 'B1-C14-L02', 'B1-C14-L03', 'B1-C14-L04', 'B1-C14-L05', 'B1-C14-L06'])
revised.update(['B1-C15-L01', 'B1-C15-L02', 'B1-C15-L03', 'B1-C15-L04', 'B1-C15-L05', 'B1-C15-L06', 'B1-C16-L01', 'B1-C16-L02', 'B1-C16-L03', 'B1-C16-L04', 'B1-C16-L05', 'B1-C17-L01', 'B1-C17-L02', 'B1-C17-L03', 'B1-C17-L04', 'B1-C17-L05', 'B1-C17-L06', 'B1-C18-L01', 'B1-C18-L02', 'B1-C18-L03', 'B1-C18-L04', 'B1-C18-L05', 'B1-C18-L06'])
revised.update(['B1-C22-L04', 'B1-C22-L01', 'B1-C22-L06', 'B1-C22-L03', 'B1-C22-L05', 'B1-C22-L02', 'B1-C20-L02', 'B1-C20-L07', 'B1-C20-L06', 'B1-C20-L05', 'B1-C20-L01', 'B1-C20-L03', 'B1-C20-L04', 'B1-C21-L01', 'B1-C21-L05', 'B1-C21-L06', 'B1-C21-L02', 'B1-C21-L03', 'B1-C21-L07', 'B1-C21-L04', 'B1-C19-L01', 'B1-C19-L03', 'B1-C19-L06', 'B1-C19-L05', 'B1-C19-L02', 'B1-C19-L04'])
revised.update(['B1-C24-L04', 'B1-C24-L01', 'B1-C24-L05', 'B1-C24-L06', 'B1-C24-L02', 'B1-C24-L03', 'B1-C23-L05', 'B1-C23-L02', 'B1-C23-L01', 'B1-C23-L04', 'B1-C23-L03', 'B1-C25-L03', 'B1-C25-L04', 'B1-C25-L07', 'B1-C25-L02', 'B1-C25-L05', 'B1-C25-L01', 'B1-C25-L06'])
revised.update(['B2-C01-L05', 'B2-C01-L06', 'B2-C01-L03', 'B2-C01-L01', 'B2-C01-L04', 'B2-C01-L02', 'B2-C04-L01', 'B2-C04-L07', 'B2-C04-L08', 'B2-C04-L06', 'B2-C04-L03', 'B2-C04-L05', 'B2-C04-L04', 'B2-C04-L02', 'B2-C03-L05', 'B2-C03-L04', 'B2-C03-L06', 'B2-C03-L02', 'B2-C03-L03', 'B2-C03-L01', 'B2-C02-L02', 'B2-C02-L01', 'B2-C02-L06', 'B2-C02-L05', 'B2-C02-L04', 'B2-C02-L03', 'B2-C02-L07'])
chapters=[]
for cid,(rel,ch) in sorted(chapterfiles.items()):
 if ch['level']!='A1':continue
 ls=[]
 for lid in ch['lessons']:
  p,l=full[lid];ls.append(dict(id=lid,chapterId=cid,title=l['title'],outcome=l['micro_objective'],content=l,outline=None,source=p,revised=lid in revised))
 chapters.append(dict(id=cid,level='A1',number=ch['position'],title=ch['title'],outcome=ch['can_do'],lessons=ls,revised=any(l['revised'] for l in ls),source=rel))
plans=[('A2','levels/a2/01-curriculum-development/en_a2_proposed_curriculum_v3.json'),('B1','levels/b1/01-curriculum-development/en_b1_lesson_outlines_v0.4.json'),('B2','levels/b2/01-curriculum-development/en_b2_lesson_outlines_v0.1.json'),('C1','levels/c1/01-curriculum-development/en_c1_lesson_outlines_v0.1.json')]
for level,rel in plans:
 for ch in read(rel)['chapters']:
  ls=[]
  for i,l in enumerate(ch['lessons'],1):
   lid=l.get('id',f"{ch['id']}-L{i:02}");p,body=full.get(lid,(rel,None))
   ls.append(dict(id=lid,chapterId=ch['id'],title=body['title'] if body else l['title'],outcome=body['micro_objective'] if body else l.get('can_do',''),content=body,outline=l,source=p,revised=lid in revised))
  outcome=ch.get('can_do_goal',ch.get('can_do',ch.get('chapter_fields',{}).get('Can-Do','')))
  chapters.append(dict(id=ch['id'],level=level,number=ch['chapter_number'],title=ch['title'],outcome=outcome,lessons=ls,revised=any(l['revised'] for l in ls),source=rel))
levels=['A1','A2','B1','B2','C1'];chapters.sort(key=lambda x:(levels.index(x['level']),x['number']))
assert len({c['id'] for c in chapters})==len(chapters)
assert len({l['id'] for c in chapters for l in c['lessons']})==sum(len(c['lessons']) for c in chapters)
counts=dict(chapters=len(chapters),lesson_entries=sum(len(c['lessons']) for c in chapters),full_lessons=sum(bool(l['content']) for c in chapters for l in c['lessons']),screens=sum(len(l['content']['screens']) for c in chapters for l in c['lessons'] if l['content']))
fingerprint=hashlib.sha256(json.dumps(hashes,sort_keys=True).encode()).hexdigest()
asof=datetime.date.fromisoformat(args.as_of) if args.as_of else datetime.datetime.now(ZoneInfo('Asia/Riyadh')).date()
data=dict(generated=asof.strftime('%d %B %Y · Asia/Riyadh'),fingerprint=fingerprint,chapters=chapters,fullCount=counts['full_lessons'])
css=(HERE/'styles.css').read_text();js=(HERE/'app.js').read_text()
body='''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LanguaCinema — Curriculum Review</title><meta name="description" content="Local English A1–C1 curriculum explorer and lesson preview."><style>__CSS__</style></head>
<body><div class="app"><aside class="sidebar"><div><div class="brand"><span class="brandmark" aria-hidden="true">L.</span>LanguaCinema</div><div class="subbrand">Course workbench</div></div><nav class="nav" aria-label="Main navigation"><button data-nav="library" class="active"><span aria-hidden="true">▦</span> Course library</button><button data-nav="changes"><span aria-hidden="true">↗</span> Recent changes</button><button data-nav="notes"><span aria-hidden="true">✎</span> My notes</button></nav><div class="sidefoot"><strong>A course shaped by learning.</strong>Chapter lengths follow the learning goal, not a fixed lesson count.<hr style="border:0;border-top:1px solid var(--line);margin:18px 0">Local editorial preview.<br>Earlier drafts need teaching review. Try the rebuilt B1 sample. Images are deferred.</div></aside><main class="main" id="content"></main></div><div id="toast" class="toast" role="status" hidden></div><noscript>Enable JavaScript to browse this local curriculum demo.</noscript><script id="course-data" type="application/json">__DATA__</script><script>__JS__</script></body></html>'''
encoded=json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
html=body.replace('__CSS__',css).replace('__DATA__',encoded).replace('__JS__',js)
(HERE/'index.html').write_text(html)
(HERE/'snapshot_manifest.json').write_text(json.dumps(dict(generated=data['generated'],fingerprint=fingerprint,input_hashes=hashes,counts=counts,lesson_counts=sorted({len(c['lessons']) for c in chapters})),indent=2)+'\n')
print('Built standalone HTML:',len(html.encode()),'bytes;',counts,'; chapter lengths:',sorted({len(c['lessons']) for c in chapters}))
