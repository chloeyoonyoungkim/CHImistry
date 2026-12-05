from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(args=['--no-sandbox']);p=b.new_page(viewport=dict(width=414,height=896));p.set_default_timeout(3500);p.on('pageerror',lambda e:print(e));p.goto('http://127.0.0.1:8041');p.wait_for_selector('h1')
 def snap(n):
  p.wait_for_timeout(120);assert p.evaluate('document.documentElement.scrollWidth<=414');p.screenshot(path='/tmp/f%02d.png'%n)
 def click(t):p.get_by_text(t,exact=False).first.click()
 snap(0);click('Start my story')
 p.fill("#ans","My idea");chip=p.locator(".tags button").first;chip.click();assert p.input_value("#ans")=="My idea, Music";chip.click();assert p.input_value("#ans")=="My idea"
 for i,v in enumerate(p.evaluate('sample')):
  assert p.locator('.tags button').count()==30;p.fill('#ans',v);snap(i+1);click('Continue')
 snap(6);p.locator('.identityFace svg').click(force=True);p.wait_for_timeout(550);assert not p.locator('.dnaFace').evaluate('e=>e.inert');click('Flip back');p.wait_for_timeout(550);p.locator('.identityFace button').press('Enter');p.wait_for_timeout(550);snap(7);click('Reveal my matches')
 assert not p.get_by_text('Saved researchers').count();assert p.locator('h1').evaluate('e=>getComputedStyle(e).fontWeight')=='600';assert p.locator('.front').count()==3
 assert p.locator('.slot').nth(1).bounding_box()['y']>p.locator('.slot').first.bounding_box()['y']
 p.set_viewport_size(dict(width=1280,height=900))
 assert len(set(x.bounding_box()['y'] for x in p.locator('.slot').all()))==1
 p.locator('.deck').screenshot(path='/tmp/deck.png')
 p.set_viewport_size(dict(width=414,height=896))
 for i in range(3):
  front=p.locator('.front').nth(i);front.scroll_into_view_if_needed();p.evaluate("document.querySelectorAll('.slot')["+str(i)+"].scrollIntoView({block:'center'})");snap(8+i*2)
  front.press('Enter');p.wait_for_timeout(550);snap(9+i*2)
  back=p.locator('.reverse').nth(i);back.get_by_text('Flip back').click();p.wait_for_timeout(530);front.click();p.wait_for_timeout(530)
  back.get_by_text('View match').click();click('Save researcher');click('All connections')
 assert p.get_by_text('Saved researchers').count()==1;assert not p.get_by_text('Constellation').count();snap(14)
 click('Explore more connections');assert p.locator('.orb').count()==12;p.get_by_label('Zoom in',exact=True).click();click('Center');click('Pause motion');p.locator('.skyBox').screenshot(path='/mnt/data/exploration.png');snap(20)
 p.locator('.orb').first.click();click('View research');p.locator('dialog .primary').click();assert p.evaluate('s.saved.length')==4;p.locator('dialog .primary').click();p.keyboard.press('Escape');click('More people');click('← Your matches');assert p.locator('.deck').count()==1
 click('Schedule');p.select_option('#whoTime','1');p.select_option('#dayTime','1')
 for j in [0,2,3]:p.locator('#mine'+str(j)).click()
 assert p.locator('.lime').count()>0
 p.locator('.moment').scroll_into_view_if_needed();p.locator('.moment').screenshot(path='/mnt/data/schedule.png');snap(15);p.locator('.suggest').click();p.locator('#list button').first.click();p.locator('#plans').scroll_into_view_if_needed();snap(16);click('Memories');assert p.locator('a[href*=maps]').count()==1;snap(17);assert not p.locator('input[type=file]').count()
 for width in [320,1280,414]:
  p.set_viewport_size(dict(width=width,height=896));assert len(set(x.bounding_box()['y'] for x in p.locator('.frameChoices button').all()))==1
 p.locator('.frameChoices').screenshot(path='/mnt/data/frame-options.png')
 for slug in ['complement','chemistry','twin']:
  btn=p.locator('[data-frame='+slug+']');btn.click();assert btn.get_attribute('aria-pressed')=='true' and p.locator('#overlay').get_attribute('src')=='frames/'+slug+'.png';p.wait_for_function("document.querySelector('#overlay').naturalWidth===1080")
 assert p.locator('.framePreview').bounding_box()['y']<p.locator('.boothLocation').bounding_box()['y'];p.locator('#covers').screenshot(path='/mnt/data/booth-layout.png');p.locator('.boothLocation').scroll_into_view_if_needed();snap(18);p.reload();p.wait_for_selector('h1');assert p.evaluate('s.saved.length===3&&s.meet.length===1');click('My Profile');click('Create profile');p.fill('[name=f0]','Demo attendee');p.fill('[name=f2]','');click('Save profile');p.evaluate('document.fonts.ready')
 link=p.locator('.qr input').input_value();p.locator('.qr img').screenshot(path='/tmp/exchange.png')
 q=b.new_page(viewport=dict(width=390,height=844));q.set_default_timeout(5000);q.goto(link);q.get_by_text('Save to People I met').click();q.reload();q.get_by_text('My Profile',exact=True).click();q.locator('summary').click();q.get_by_text('Scan a profile QR',exact=False).click();q.set_input_files('input[type=file]','/tmp/exchange.png');q.get_by_text('Update saved profile').click();assert q.evaluate('s.people.length')==1
 click('Back to My Profile');snap(19)
 for width in [320,375,414,1280]:
  p.set_viewport_size(dict(width=width,height=896));assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
 print('passed')
