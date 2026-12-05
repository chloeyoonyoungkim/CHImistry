from playwright.sync_api import sync_playwright
from pathlib import Path
out=Path('dist/frames');out.mkdir(exist_ok=True)
with sync_playwright() as w:
 b=w.chromium.launch(args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=1080,height=1350))
 for j,(slug,title,tag,bg,fg) in enumerate([('twin','Research Twin','Shared curiosity.','#c6b4ff','#39216f'),('complement','Perfect Complement','Better together.','#e3f88b','#293d13'),('chemistry','Unexpected Chemistry','Beyond boundaries.','#ffc1da','#702044')]):
  f=out/'template.html'
  f.write_text(f'''<!doctype html><style>
  @font-face{{font-family:R;src:url(../Raleway.ttf)}}body{{margin:0;color:{fg};font:500 43px R;overflow:hidden}}.window{{position:absolute;inset:125px 38px 221px;border-radius:32px;box-shadow:0 0 0 2000px {bg}}}
  header,footer,aside,span{{position:absolute}}header{{left:43px;top:36px;font:bold 48px Arial;letter-spacing:-2px}}header img{{height:45px;vertical-align:middle;filter:brightness(.17)}}aside{{right:46px;top:48px;font:700 27px R;letter-spacing:4px}}
  footer{{bottom:51px;left:48px}}b{{display:block;font:750 {94 if j==0 else 66}px R;letter-spacing:-2px;margin-bottom:8px}}
  .art{{position:absolute;right:16px;bottom:{95 if j else 28}px;width:{290 if j else 362}px;transform:rotate(9deg);filter:drop-shadow(0 0 5px {bg})}}
  span{{color:{bg};font-size:118px;left:48px;top:95px}}span+span{{font-size:66px;left:124px;top:195px}}
  </style><div class="window"></div><header><img src="../logo.svg"> <img src="../chi.svg">mistry</header><aside>PITTSBURGH · CHI 2027</aside><span>✦</span><span>✦</span><footer><b>{title}</b>{tag}</footer><img class="art" src="../paint-{j}.webp">''')
  p.goto(f.resolve().as_uri());p.evaluate('document.fonts.ready');p.screenshot(path=str(out/(slug+'.png')),omit_background=True)
 f.unlink()
