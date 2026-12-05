// Only explicitly entered fields travel in the URL fragment.
const fields=['Display name','Research interests','Contact or portfolio (optional)']
const limits=[50,110,100]
let pending=null,stream=null,timer,epoch=0
const codeURL=p=>location.origin+location.pathname+'#meet='+btoa(Array.from(new TextEncoder().encode(JSON.stringify(p)),n=>String.fromCharCode(n)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
function parseProfile(raw){
 const u=new URL(raw)
 if(u.origin!==location.origin||u.pathname!==location.pathname||!/^#meet=[\w-]{1,1800}$/.test(u.hash))throw Error()
 const bytes=Uint8Array.from(atob(u.hash.slice(6).replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
 const p=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))
 if(!Array.isArray(p)||p.length!==4||typeof p[0]!=='string'||!/^[-a-f0-9]{36}$/.test(p[0])||!p.slice(1).every((x,i)=>typeof x==='string'&&x.length<=limits[i]&&!/[\u0000-\u001f]/.test(x))||!p[1].trim())throw Error()
 return p
}
function profileText(p,showName=true){
 return (showName?'<h2>'+E(p[1])+'</h2>':'')+[2,3].filter(i=>p[i]).map(i=>'<strong>'+fields[i-1].replace(' (optional)','')+'</strong><p>'+E(p[i])+'</p>').join('')
}
function exploration(){
 const mine=s.me,people=s.people||[]
 return '<div class="explore"><h1>My Profile</h1><p>Exchange profiles with people you meet at CHI.</p>'+
 card(0,'<strong>✦ My profile</strong>'+(mine?profileText(mine):'<h2>Introduce yourself</h2><p>Choose what to share on your personal QR card.</p>')+
 (mine?g('My QR code','share','primary'):'')+g(mine?'Edit profile':'Create profile','editProfile'))+
 g('Scan a profile QR →','scan','primary')+
 '<h2>People I met</h2>'+(people.length?people.map((p,n)=>'<details><summary>'+E(p[1])+'</summary>'+profileText(p,false)+b('Remove','removePerson('+n+')')+'</details>').join(''):'<p>Scan a CHImistry QR code to save someone here.</p>')+
 '<small>Saved on this device. Profiles are self-reported.</small>'+savedList()+(M.length?'':g('Start my story','home'))+'</div>'
}
function editProfile(){
 const values=s.me?.slice(1)||['',(s.a[0]||'').slice(0,110),'']
 return '<h2>My profile</h2><p>Anyone with your QR or link can read and save these fields. Your schedule and other answers stay private.</p><form onsubmit="event.preventDefault();storeProfile(this)">'+fields.map((f,i)=>'<label>'+f+'<input name="f'+i+'" maxlength="'+limits[i]+'" '+(i?'':'required')+' value="'+E(values[i])+'"></label>').join('')+'<button class="primary">Save profile</button></form>'+g('Cancel','explore')
}
function storeProfile(form){
 const v=fields.map((_,i)=>form.elements['f'+i].value.trim())
 if(!v[0])return form.elements.f0.focus()
 s.me=[s.me?.[0]||crypto.randomUUID(),...v];go('share')
}
function shareProfile(){
 const qr=qrcode(0,'M');qr.addData(codeURL(s.me));qr.make()
 return '<div class="qr"><h2>My QR code</h2><p>Ask someone to scan this with their camera or in My Profile.</p>'+qr.createImgTag(8,32,'CHImistry profile QR code')+card(0,profileText(s.me))+
 '<label>Shareable profile link<input readonly onclick="this.select()" value="'+E(codeURL(s.me))+'"></label><small>Anyone with this link can save a copy. Share a new code after editing.</small><p>'+g('Back to My Profile','explore')+'</p></div>'
}
function review(){
 if(!pending)return '<h2>Invalid profile</h2>'+g('Back to My Profile','explore')
 const same=s.me?.[0]===pending[0],known=s.people?.some(p=>p[0]===pending[0])
 return '<h2>Review profile</h2>'+card(2,profileText(pending))+'<p>Confirm these details with the person sharing them.</p>'+(same?'This is your own profile.':b(known?'Update saved profile':'Save to People I met','keepPerson()','primary'))+g('Cancel','explore')
}
function keepPerson(){
 s.people=[pending,...(s.people||[]).filter(p=>p[0]!==pending[0])];pending=null;go('explore')
}
function removePerson(n){if(confirm('Remove this saved profile from this device?')){s.people.splice(n,1);go('explore')}}
function fromLink(){
 if(!location.hash.startsWith('#meet='))return false
 try{pending=parseProfile(location.href)}catch{pending=null}
 history.replaceState(null,'',location.pathname);go('review');return true
}
addEventListener('hashchange',fromLink)
function scanner(){
 return '<h2>Scan a profile</h2><p>Point your camera at a CHImistry QR code. Images are processed on this device.</p><video muted playsinline hidden style="width:100%;max-height:48vh"></video><p role="status" id="scanStatus"></p>'+b('Start camera','camera()','primary')+b('Stop camera','stopScan()')+'<label>Or choose a QR image<input type="file" accept="image/*" onchange="readImage(this.files[0])"></label><label>Or paste a profile link<input id="incoming" type="url"></label>'+b('Review profile',"acceptCode(document.getElementById('incoming').value)")+g('Back','explore')
}
function stopScan(){
 epoch++;clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=null
 const v=$('video');if(v){v.srcObject=null;v.hidden=true;$('#scanStatus').textContent=''}
}
addEventListener('pagehide',stopScan)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&stream)stopScan()})
function acceptCode(raw){
 try{pending=parseProfile(raw)}catch{$('#scanStatus').textContent='Use a valid CHImistry profile code or link.';return false}
 go('review');return true
}
function decodeFrame(source,w,h){
 const c=document.createElement('canvas'),scale=Math.min(1,1152/Math.max(w,h))
 c.width=Math.round(w*scale);c.height=Math.round(h*scale)
 const ctx=c.getContext('2d');ctx.drawImage(source,0,0,c.width,c.height)
 return jsQR(ctx.getImageData(0,0,c.width,c.height).data,c.width,c.height)?.data
}
async function readImage(file){
 if(!file)return
 stopScan();const token=epoch
 try{const im=await createImageBitmap(file);const data=decodeFrame(im,im.width,im.height);im.close();if(token===epoch)acceptCode(data)}
 catch{if(token===epoch)$('#scanStatus').textContent='Try a clear PNG or JPEG of the QR code.'}
}
async function camera(){
 stopScan();const token=epoch,v=$('video')
 try{
  const feed=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
  if(token!==epoch){feed.getTracks().forEach(t=>t.stop());return}
  stream=feed;v.hidden=false;v.srcObject=feed;await v.play()
  function tick(){
   if(token!==epoch)return
   if(v.readyState>=2){const raw=decodeFrame(v,v.videoWidth,v.videoHeight);if(raw&&acceptCode(raw))return}
   timer=setTimeout(tick,260)
  }
  tick()
 }catch{if(token===epoch){stopScan();$('#scanStatus').textContent='Camera unavailable. Allow camera access, choose a QR image or paste a link.'}}
}
