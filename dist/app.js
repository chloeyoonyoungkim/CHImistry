const $=s=>document.querySelector(s),E=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const names=['Research Twin','Perfect Complement','Unexpected Chemistry'],bg=['#ddd0ff','#e3f88b','#ffc1da'],fg=['#39216f','#293d13','#702044'],W=[[40,30,10,5,15],[15,25,20,30,10],[10,50,10,10,20]]
const Q=['What are you curious about?','What are you working on?','What is your superpower?','What would you love to learn?','What brings you to CHI?'],sample=['Collaborative music making','helping musicians stay in sync during remote collaboration','Designing musical interfaces','Spatial audio','Meet artists and researchers for a live jam']
let s=JSON.parse(localStorage.chi||'null')||{a:[],saved:[],busy:[],meet:[]},page='home',i=0,k=0,S,P,M=[],filter='',only=false
const save=()=>localStorage.chi=JSON.stringify(s),b=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',g=(t,p,c='')=>b(t,"go('"+p+"')",c),card=(j,t)=>'<article style="background:'+bg[j]+';color:'+fg[j]+'">'+t+'</article>'
const star='<path d="M0 -56 Q6 -6 56 0 Q6 6 0 56 Q-6 6 -56 0 Q-6 -6 0 -56"/>'
const shapes=['<circle cx="185" cy="136" r="120"/><circle cx="315" cy="136" r="120"/><path fill="#9670ff" d="M250 35A120 120 0 0 1 250 237A120 120 0 0 1 250 35"/>','<path d="M50 28H240V105C335 40 335 230 240 165V244H50Z"/><path fill="#799e24" d="M450 28H260V79C361 42 361 228 260 191V244H450Z"/>','<g fill="none" stroke="currentColor" stroke-width="10"><ellipse cx="250" cy="136" rx="210" ry="62" transform="rotate(-27 250 136)"/><ellipse cx="250" cy="136" rx="210" ry="62" transform="rotate(27 250 136)"/></g><g transform="translate(250 136)">'+star+'</g><circle cx="404" cy="54" r="25"/>']
const art=j=>'<svg aria-hidden="true" viewBox="0 0 500 272" fill="currentColor">'+shapes[j]+'</svg>'
const hero='<img class="heroArt" src="chemistry.webp" width="1254" height="1254" fetchpriority="high" alt="Smiling lavender circles, lime puzzle pieces and a pink star surrounded by intersecting orbits.">' 
const words=t=>[...new Set((t.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(x=>x.length>1&&!('the and for with from how are using through into about want learn find users'.split(' ').includes(x))).map(x=>x.replace(/s$/,'')))],hit=(a,z)=>a.filter(x=>z.includes(x))
function rank(){
let [t,p,e,l]=s.a,scope=words(p+' '+t),methods=words('interviews survey prototyping ethnography experiment modeling design observation participatory'),domains=words('health healthcare education music gaming work accessibility mobility learning children climate robotics'),A=[words(t),words(p),hit(scope,methods),words(e),hit(scope,domains)]
let rows=P.map(([a,title,abs],id)=>{let z=words(title+' '+abs),h=A.map(v=>hit(v,z)),v=h.map((x,j)=>x.length/Math.max(1,A[j].length)),learn=hit(words(l),z);return {id,a,title,h,v,learn,d:hit(domains,z)}})
M=[];for(let j=0;j<3;j++){for(let r of rows){let v=r.v.slice();if(j===1)v[3]=r.learn.length?1-v[3]*.5:0;if(j===2)v[4]=v[1]&&A[4].length&&r.d.length&&!v[4]?1:0;r.score=W[j].reduce((n,w,h)=>n+w*v[h],0)}M.push(rows.filter(r=>!M.some(m=>m.a===r.a)).sort((a,b)=>b.score-a.score)[0])}}
function go(p,j=k){if(p==="schedule")partnerName=M[j]?.a;stopScan();page=p;k=j;save();render();scrollTo(0,0);$('main').focus()}
function toggle(key,id){if(key==='busy'&&!s.busy.includes(id)&&s.meet.some(m=>S[id][0]<m.time.slice(0,-2)+(m.time.endsWith('00')?'30':'60')&&S[id][1]>m.time))return alert('Cancel the overlapping meetup first.');let v=s[key];v.includes(id)?v.splice(v.indexOf(id),1):v.push(id);save();render()}
function render(){
let a=s.a,r=M[k],t='',next=(x,p)=>g(x+' →',p,'primary')
$('nav').innerHTML=M.length?['My DNA','Connections','Schedule','Memories','My Profile'].map((x,j)=>g(x,['persona','connections','schedule','booth','explore'][j])).join(''):g('Home','home')+g('My Profile','explore')
switch(page){
case 'home':t='<section><div><h1>Find your<br>research<br><em>chemistry.</em></h1><p>Discover your research persona<br>and meet three minds worth a conversation at CHI.</p>'+b('Start my story →',"i=0;go('ask')",'primary')+b('Try a demo',"s.a=sample.slice();rank();go('persona')")+'</div>'+hero+'</section>';break
case 'ask':t='<strong>Question 0'+(i+1)+' / 05</strong><form onsubmit="event.preventDefault();answer()"><h1><label for="ans">'+Q[i]+'</label></h1><input required maxlength="1000" id="ans" value="'+E(a[i]||'')+'" placeholder="Type your answer" oninput="syncTags()"><div class="tags" role="group" aria-label="Keyword examples"><small>Ideas from CHI 2026 · Select one or more</small>'+examples[i].map((x,n)=>'<button type="button" aria-pressed="false" onclick="pick('+n+')">'+x+'</button>').join('')+'</div>'+(i===1?'<p>Include your problem, method and field.</p>':'')+'<div class="steps"><button type="button" onclick="previousQuestion()">Back</button><button class="primary">Continue →</button></div></form>';break
case 'persona':let j=/design|build|prototyp/i.test(a[2])?1:/interview|research/i.test(a[2])?0:2;t=personaCard(j,a)+b('Edit answers',"i=0;go('ask')");break
case 'connections':t=matchDeck()+`<div class="beyond"><h2>Curious who else is out there?</h2><p>Explore researchers beyond your three matches.</p><button id="openMap" class="primary" onclick="returnY=scrollY;go('network')">Explore more connections →</button></div>`+'<div id=archiveSaved>'+savedList()+'</div>';break
case 'explore':t=exploration();break
case 'editProfile':t=editProfile();break
case 'share':t=shareProfile();break
case 'scan':t=scanner();break
case 'review':t=review();break
case 'detail':let overlap=[...new Set(r.h.flat())].join(', '),why=[overlap?'Related terms include '+overlap:'No direct overlap found',r.learn.length?'Their paper mentions something you want to learn — '+r.learn.join(', '):'Explore whether their approach could extend your work',r.h[1].length?'A possible bridge through '+r.h[1].join(', ')+' · field clues include '+(r.d.join(', ')||'no clear domain'):'An exploratory introduction without a clear problem match'][k];t=card(k,painted(k)+'<strong>0'+(k+1)+' / 03 · '+names[k]+'</strong><h1>'+E(r.a)+'</h1>First listed author · CHI 2026<p>'+E(r.title)+'</p>'+(P[r.id][3].startsWith('https://doi.org/')?'<a href="'+E(P[r.id][3])+'">Read paper ↗</a>':'')+'<h2>Why you might click</h2>'+E(why)+'<p>Keyword suggestion only. Expertise, attendance and availability are unverified.</p><h2>Try together</h2>'+E('Explore '+a[0]+' through '+a[3]+', drawing on the paper’s '+['research question','methods','application context'][k]+'.')+'<h2>Break the ice</h2>'+E('“I’m working on '+a[1]+'. What would you '+['test first','teach someone new to '+a[3],'change if you brought your work into my field'][k]+'?”')+'<p>'+b(s.saved.includes(r.id)?'Unsave':'Save researcher',"toggle('saved',"+r.id+")")+g('Find a time','schedule')+'</p>'+next('All connections','connections'));break
case 'network':t=galaxy();break
case 'schedule':t=schedule();break
case 'booth':t=boothGuide();break;
case 'about':t='<h2>Data & privacy</h2>Independent competition prototype. Adapted session and paper metadata © ACM CHI 2026 from the <a href="https://chidigitalexperience.org/programme-data/">official archive</a>, under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>. Matches use provisional keyword weights. No endorsement or participation is implied. Answers, private moment notes, selections and plans stay in browser storage. QR images are decoded locally. Shared profile links contain your chosen fields. Saved profiles stay on this device. Copies held by others cannot be erased here. Hosting may log requests.<p>'+g('Home','home')+b('Erase local data',"if(confirm('Clear this device?')){localStorage.removeItem('chi');location.reload()}");break}
$('main').innerHTML=['home','connections','network'].includes(page)?t:'<aside>'+t+'</aside>';if(page==='booth')selectFrame(spark.frame);if(page==='network')initMap();if(page==='ask')syncTags()}
function answer(){let x=$('#ans').value.trim();if(!x)return;s.a[i]=x;if(i<4){i++;go('ask')}else{rank();go('persona')}}
function picker(){return '<label>Connection<select onchange="k=+this.value;render()">'+M.map((m,j)=>'<option value="'+j+'" '+(k===j?'selected':'')+'>'+names[j]+' · '+E(m.a)+'</option>').join('')+'</select></label>'}
let partnerName,dayIndex=0,block=0,chosen=''
function refreshTime(id){render();document.getElementById(id)?.focus({preventScroll:true})}
function markFree(t,id){
 s.free??=[]
 s.free=s.free.includes(t)?s.free.filter(x=>x!==t):[...s.free,t]
 chosen=t;save();refreshTime(id)
}
function planTime(){
 if(!chosen||!s.free?.includes(chosen)||s.meet.some(m=>m.time===chosen))return
 s.meet.push({time:chosen,a:partnerName});chosen='';save();refreshTime('plans')
}
function timing(){
 const people=[...new Set([...M.map(m=>m.a),...s.saved.map(id=>P[id][0]),...(s.people||[]).map(p=>p[1])])]
 if(!people.includes(partnerName))partnerName=people[0]
 const days=[...new Set(S.map(x=>x[0].slice(0,5)))].sort(),day=days[dayIndex]
 const date=d=>new Date('2026-'+d+'T12:00Z').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'})
 const clock=n=>((Math.floor(n/2)%12)||12)+(n%2?':30':'')+(n<24?'am':'pm')
 const stamp=n=>day+' '+String(Math.floor(n/2)).padStart(2,'0')+(n%2?':30':':00')
 const seed=[...partnerName].reduce((n,c)=>n+c.codePointAt(0),dayIndex)
 const cells=[0,1,2,3].map(i=>{
  const n=20+block*4+i,t=stamp(n),end=stamp(n+1)
  const busy=s.meet.some(m=>m.time<end&&t<m.time.slice(0,-2)+(m.time.endsWith('00')?'30':'60'))||s.busy.some(id=>S[id][0]<end&&S[id][1]>t)
  const mine=!busy&&s.free?.includes(t),other=(seed+n)%3!==0
  return {i,t,busy,mine,other,both:mine&&other,label:clock(n),range:clock(n)+'–'+clock(n+1)}
 })
 const pick=cells.find(c=>c.both&&c.t===chosen)||cells.find(c=>c.both)
 chosen=pick?.t||''
 const opts=(arr,v)=>arr.map((x,i)=>'<option value="'+i+'" '+(i===v?'selected':'')+'>'+E(x)+'</option>').join('')
 const row=fn=>cells.map(fn).join('')
 return `<div class="moment"><small>FIND YOUR MOMENT</small><h2>Great chemistry. Perfect timing.</h2>
 <label>Compare with<select id="whoTime" onchange="partnerName=this.selectedOptions[0].text;refreshTime(this.id)">${opts(people,people.indexOf(partnerName))}</select></label>
 <div class="when"><label>Day<select id="dayTime" onchange="dayIndex=+this.value;refreshTime(this.id)">${opts(days.map(date),dayIndex)}</select></label><label>Time<select id="rangeTime" onchange="block=+this.value;refreshTime(this.id)">${opts([20,24,28,32].map(n=>clock(n)+'–'+clock(n+4)),block)}</select></label></div>
 <p>Tap your free times in the You row. Each slot is 30 minutes.</p>
 <div class="timeGrid"><span></span>${row(c=>'<span>'+c.label+'</span>')}
 <strong>You</strong>${row(c=>`<button id="mine${c.i}" aria-label="You, ${c.label}, ${c.busy?'booked':'available'}" aria-pressed="${!!c.mine}" ${c.busy?'disabled':''} onclick="markFree('${c.t}',this.id)">${c.busy?'Busy':c.mine?'✓':'+'}</button>`)}
 <strong>${E(partnerName.split(' ')[0])}</strong>${row(c=>`<span class="tile ${c.other?'pink':''}" aria-label="${c.label} ${c.other?'available':'unavailable'}">${c.other?'✓':'–'}</span>`)}
 <strong>Both</strong>${row(c=>c.both?`<button class="lime" id="both${c.i}" aria-label="Meet at ${c.label}" aria-pressed="${chosen===c.t}" onclick="chosen='${c.t}';refreshTime(this.id)">Free</button>`:'<span class="tile">–</span>')}</div>
 <p>✓ Available · Partner times are simulated.</p>
 <div class="timeNote" role="status">${pick?'<strong>'+date(day)+' · '+pick.range+'</strong><br>You’re both free in this demo.':cells.some(c=>c.mine)?'No overlap here. Try another time or person.':'Select a time to see when you’re both free.'}</div>
 <button class="suggest" onclick="planTime()" ${pick?'':'disabled'}>Suggest a meetup</button>
 <small>Saved on this device only. No invitation is sent.</small></div><h2 id="plans" tabindex="-1">My plans</h2>`
}
function schedule(){
return '<h1>My schedule</h1>CHI 2026 replay · Barcelona time · April<br>'+timing()+s.meet.map((m,j)=>E(m.time+' · Lobby coffee with '+m.a)+' (local plan) '+b('Cancel','s.meet.splice('+j+',1);save();render()')+'<br>').join('')+s.busy.map(id=>E(S[id][0]+' · '+S[id][2])+b('Remove',"toggle('busy',"+id+")")+'<br>').join('')+programme()}
let progDay='',fromTime='',untilTime='',limit=5
function programme(){
 const dates=[...new Set(S.map(x=>x[0].slice(0,5)))].sort()
 return `<h2>CHI programme</h2><div class="prog"><label>Search sessions<input type="search" value="${E(filter)}" oninput="filter=this.value;refreshProgramme()"></label>
 <label>Date<select id="progDay" onchange="progDay=this.value;refreshProgramme()"><option value="">All days</option>${dates.map(d=>'<option value="'+d+'" '+(d===progDay?'selected':'')+'>'+new Date('2026-'+d+'T12:00Z').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'})+'</option>').join('')}</select></label>
 <div class="when"><label>From<input type="time" value="${fromTime}" onchange="fromTime=this.value;refreshProgramme()"></label><label>Until<input type="time" value="${untilTime}" onchange="untilTime=this.value;refreshProgramme()"></label></div>
 <label class="freeCheck"><input type="checkbox" ${only?'checked':''} onchange="only=this.checked;refreshProgramme()">Available only</label>
 <small>Barcelona time. Available only hides sessions that overlap your saved sessions or meetups.</small>
 <button onclick="progDay=fromTime=untilTime=filter='';only=false;limit=5;render();document.querySelector('.prog input').focus()">Clear filters</button></div><div id="list">${listHTML()}</div>`
}
function listHTML(){
 if(fromTime&&untilTime&&fromTime>=untilTime)return '<p role="status">Choose an end time after the start time.</p>'
 const blocked=only?[...s.busy.map(id=>S[id]),...s.meet.map(m=>[m.time,m.time.slice(0,-2)+(m.time.endsWith('00')?'30':'60')])]:[]
 const rows=S.map(([x,y,n],id)=>({x,y,n,id})).filter(({x,y,n})=>
 (!progDay||x.startsWith(progDay))&&(!fromTime||x.slice(6)>=fromTime)&&(!untilTime||y.slice(6)<=untilTime)&&n.toLowerCase().includes(filter.trim().toLowerCase())&&!blocked.some(([a,b])=>x<b&&y>a))
 return '<p role="status">'+(rows.length?'Showing '+Math.min(limit,rows.length)+' of '+rows.length+' sessions':'No sessions match. Try another time or clear the filters.')+'</p>'+rows.slice(0,limit).map(({x,y,n,id})=>b(E(x+'–'+y.slice(6)+' · '+n)+(s.busy.includes(id)?' ✓ Remove':' ＋ Add'),"toggle('busy',"+id+")",'row')).join('')+(rows.length>limit?b('Show more','moreSessions()'):'')+(limit>5?b('Show less',"refreshProgramme();document.querySelector('#list .row').focus()"):'')
}
function moreSessions(){
 const first=limit;limit+=5;$('#list').innerHTML=listHTML()
 document.querySelectorAll('#list .row')[first]?.focus()
}
function refreshProgramme(){limit=5;$('#list').innerHTML=listHTML()}

const frameKeys=['twin','complement','chemistry']
function selectFrame(j){
 spark.frame=j;$('#sparkBox').style.setProperty('--accent',bg[j]);$('#sparkArt').src='paint-'+j+'.webp'
 const image=$('#overlay')
 image.src='frames/'+frameKeys[j]+'.png'
 image.alt=names[j]+' photo frame'
 document.querySelectorAll('.frameChoices button').forEach((button,index)=>button.setAttribute('aria-pressed',index===j))
}
function boothGuide(){
 return `<div id="covers"><h1 class="srTitle">Photo booth</h1><div class="frameChoices" role="group" aria-label="Preview a frame">${names.map((name,j)=>`<button style="--tone:${bg[j]}" data-frame="${frameKeys[j]}" aria-controls="overlay" aria-pressed="${j===0}" onclick="selectFrame(${j})">${name.replace(' ','<br>')}</button>`).join('')}</div><figure class="framePreview"><div class="photoNote">your photo<br>will go here<svg aria-hidden="true" viewBox="0 0 120 40"><path d="M10 15Q57 4 110 12M52 22q-8-10-12-2t12 14q18-14 11-17t-11 5" transform="translate(7 0)" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></div><img id="overlay" src="frames/twin.png" alt="Research Twin photo frame"></figure><p>Choose a frame and take a photo together at the CHImistry booth.</p>
 <div id="sparkBox">${sparkHTML()}</div><article class="boothLocation"><h2>Find the photo booth</h2>
 <a href="booth-map.svg" target="_blank" rel="noopener"><img src="booth-map.svg" alt="Enlarge the proposed booth map"></a>
 <div>Near registration · Pending approval<p>David L. Lawrence Convention Center<br>Pittsburgh, PA</p><a href="https://www.google.com/maps/search/?api=1&query=David+L+Lawrence+Convention+Center+Pittsburgh" target="_blank" rel="noopener">View conference venue on map ↗</a></div></article></div>`}
fetch('data.json').then(x=>x.json()).then(d=>{[S,P]=d;if(s.a.length===5)rank();if(!fromLink())render()}).catch(()=>$('main').textContent='Archive unavailable. Reload to retry.')

const examples=[
  [
    "Music",
    "Human-AI interaction",
    "Robotics",
    "Digital art",
    "Social computing",
    "Games",
    "Accessibility",
    "Virtual reality",
    "Education",
    "Wearables",
    "Privacy",
    "Digital health",
    "Sustainability",
    "Creativity",
    "Haptics",
    "Visualization",
    "Social media",
    "Embodied interaction",
    "Affective computing",
    "Augmented reality",
    "Digital fabrication",
    "Sound design",
    "Online communities",
    "Tangible interaction",
    "Human-robot interaction",
    "Fashion",
    "Sports",
    "Mental health",
    "Generative AI",
    "Computer vision"
  ],
  [
    "Remote collaboration",
    "Creative tools",
    "Trust in AI",
    "Game-based learning",
    "Sustainable HCI",
    "Community building",
    "Misinformation",
    "Online harassment",
    "Digital inclusion",
    "Mental health",
    "Aging in place",
    "Content moderation",
    "Data privacy",
    "Algorithmic bias",
    "Work practices",
    "Accessible design",
    "Social connection",
    "Climate change",
    "Human-robot collaboration",
    "Attention management",
    "Creative collaboration",
    "Online safety",
    "Emotion regulation",
    "Language learning",
    "Social isolation",
    "Decision making",
    "Knowledge sharing",
    "Bias mitigation",
    "Environmental awareness",
    "Skill acquisition"
  ],
  [
    "Prototyping",
    "Interviews",
    "Creative coding",
    "Data visualization",
    "Interaction design",
    "Ethnography",
    "Co-design",
    "Surveys",
    "Machine learning",
    "User studies",
    "Thematic analysis",
    "Storytelling",
    "Game design",
    "Physical computing",
    "Fabrication",
    "Field studies",
    "Usability testing",
    "Design research",
    "Data analysis",
    "Sound design",
    "Co-design workshops",
    "Content analysis",
    "Video analysis",
    "Diary studies",
    "Statistical analysis",
    "Animation",
    "Hardware design",
    "Contextual inquiry",
    "Focus groups",
    "Rapid prototyping"
  ],
  [
    "Spatial audio",
    "Machine learning",
    "Participatory design",
    "Haptics",
    "Mixed reality",
    "Motion tracking",
    "Eye tracking",
    "Generative AI",
    "Digital fabrication",
    "Research through design",
    "Wearable sensing",
    "Gesture recognition",
    "Explainable AI",
    "Multimodal interaction",
    "Tangible interfaces",
    "Qualitative methods",
    "Conversational agents",
    "Brain-computer interfaces",
    "Embodied AI",
    "Speculative design",
    "Computer vision",
    "Natural language processing",
    "Sensor fusion",
    "Virtual environments",
    "Biofeedback",
    "Generative design",
    "Digital storytelling",
    "Soft robotics",
    "Computational design",
    "Speech recognition"
  ],
  [
    "Find collaborators",
    "Explore new fields",
    "Meet peers",
    "Get feedback",
    "Learn new methods",
    "Share my work",
    "Find a mentor",
    "Mentor students",
    "Join workshops",
    "Try demos",
    "Present a poster",
    "Attend talks",
    "Take a course",
    "Join a panel discussion",
    "Discover emerging research",
    "Meet authors",
    "Explore publishing",
    "Connect across cultures",
    "Join a research community",
    "Find project ideas",
    "Meet industry practitioners",
    "Explore doctoral research",
    "Find teaching ideas",
    "Discover new tools",
    "Hear keynotes",
    "Join a meet-up",
    "Discuss research ethics",
    "Explore student projects",
    "Build a workshop team",
    "Reconnect with collaborators"
  ]
]
function parts(){return $('#ans').value.split(',').map(x=>x.trim()).filter(Boolean)}
function syncTags(){
 const selected=parts().map(x=>x.toLowerCase())
 document.querySelectorAll('.tags button').forEach(el=>el.setAttribute('aria-pressed',selected.includes(el.textContent.toLowerCase())))
}
function pick(n){
 const input=$('#ans'),tag=examples[i][n],items=parts(),other=items.filter(x=>x.toLowerCase()!==tag.toLowerCase())
 const value=(other.length===items.length?[...items,tag]:other).join(', ')
 if(value.length>input.maxLength)return alert('Shorten your answer to add another keyword.')
 input.value=value
 syncTags()
}

function previousQuestion(){if(i){i--;go('ask')}else go('home')}

const revealed=new Set()
function painted(j,square=false){
 const box=square?'0 28 388 332':'0 0 500 272'
 const bounds=square?'x="32" y="47" width="324" height="294"':'x="42" y="6" width="416" height="260"'
 return `<svg aria-hidden="true" viewBox="${box}"><image href="paint-${j}.webp" ${bounds} preserveAspectRatio="xMidYMid meet"/></svg>`
}
function matchDeck(){
 const heading=`<div class="matchHead"><h1 style="font-weight:600;letter-spacing:-.028em;word-spacing:normal">Your matches</h1></div>`
 return heading+'<p>Choose a card to reveal your connection.</p><div class="deck">'+M.map((m,j)=>{
 const open=revealed.has(m.id),terms=[...new Set(j===1?m.learn:j===2?m.h[1]:m.h.flat())].slice(0,3).join(', ')
 const reason=terms?['Your interests overlap around ','Explore a skill on your learning list — ','A possible link across fields — '][j]+terms+'.':'Explore how this paper might inform your interest in '+s.a[0].slice(0,65)+'.'
 return `<div class="slot"><div class="turn ${open?'shown':''}">
 <button class="front" ${open?'inert':''} onclick="flip(${j},true)">${painted(j,true)}<span>${names[j]}</span><small>${['Shared curiosity.','Better together.','Beyond boundaries.'][j]}</small></button>
 <div class="reverse" ${open?'':'inert'}><strong>${names[j]}</strong><h2 tabindex="-1">${E(m.a)}</h2><p>${E(reason)}</p><div class="paper">${E(m.title)}</div><div><button onclick="go('detail',${j})">View match →</button><button onclick="flip(${j},false)">Flip back</button></div></div>
 </div></div>`
 }).join('')+'</div><p><small>Suggestions from CHI 2026 papers. Author participation is unconfirmed.</small></p>'
}
function flip(j,open){
 const el=document.querySelectorAll('.turn')[j]
 revealed[open?'add':'delete'](M[j].id)
 el.classList.toggle('shown',open)
 el.querySelector('.front').inert=open
 el.querySelector('.reverse').inert=!open
 el.querySelector(open?'h2':'.front').focus({preventScroll:true})
}

function personaCard(j,a){
 const labels=['Curiosity','Problem space','Strength','Learning edge','CHI goal']
 return `<div class="identity" style="--paper:${bg[j]};--ink:${fg[j]}">
 <div class="turn">
 <article class="identityFace">${painted(j)}<strong>Your research persona</strong>
 <h1>The ${['Listener','Maker','Explorer'][j]}</h1>
 <p>You bring ${E(a[2])} to ${E(a[0])}. Your next frontier? ${E(a[3])}.</p>
 <button onclick="turnPersona(true)">Flip to reveal my DNA ↻</button></article>
 <article class="dnaFace" inert><h2 tabindex="-1">Your research DNA</h2>
 <dl>${a.map((x,n)=>'<dt>'+labels[n]+'</dt><dd>'+E(x)+'</dd>').join('')}</dl>
 <div><button onclick="revealed.clear();go('connections')">Reveal my matches →</button>
 <button onclick="turnPersona(false)">Flip back</button></div></article>
 </div></div>`
}
function turnPersona(show){
 const el=$('.identity .turn')
 el.classList.toggle('shown',show)
 $('.identityFace').inert=show
 $('.dnaFace').inert=!show
 $(show?'.dnaFace h2':'.identityFace button').focus({preventScroll:true})
 if(el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'})
}


function savedList(){return (s.saved.length?'<h2 style="font-weight:600">Saved researchers</h2>'+s.saved.map(id=>{
 const [author,title,,url]=P[id],j=M.findIndex(m=>m.id===id)
 return '<div style="padding:16px 0;border-top:1px solid #ffffff33;overflow-wrap:anywhere"><b>'+E(author)+'</b><p>'+E(title)+'</p>'+(j>=0?b('View match →',"go('detail',"+j+")"):'')+(url.startsWith('https://doi.org/')?'<a href="'+E(url)+'">Read paper ↗</a> ':'')+b('Remove',"toggle('saved',"+id+")")+'</div>'
}).join(''):'')}

let skyPage=0,stillSky=false
const hues=['#c7b1ff','#e3f88b','#ffaacd'],kinds=['Resonance','Catalyst','Wildcard']
const themes=['Education','Music','Robotics','Vision','Climate','Games','Conversation','Health','VR','AI','Accessibility','Haptics','Creativity','Privacy','Collaboration','Children','Embodiment','Mobility','Trust','Social media','Writing','Work','Sound','Emotion','Visualization','Learning','Interaction','Design']
const patterns=[/educat|literacy|school/i,/music|musician|singing/i,/robot/i,/gaze|eye tracking|visual perception/i,/climate|sustainab|ecolog/i,/\bgame|gaming|playful/i,/conversation|chatbot/i,/health|therapy|clinical|wellbeing/i,/virtual reality|\bVR\b|immersive/i,/\bAI\b|artificial intelligence|language model|\bLLMs?\b/i,/accessib|disabilit|blind|deaf/i,/haptic|tactile/i,/creativ|artist/i,/privacy|surveillance/i,/collaborat|teamwork/i,/children|childhood|kids/i,/embodi|embodied/i,/mobility|walking|driving/i,/\btrust/i,/social media/i,/writing/i,/workplace|worker/i,/audio|sound/i,/emotion|affectiv/i,/visuali[sz]ation/i,/learning/i,/interaction/i,/design/i]
const methods=['Interviews','Survey','Co-design','Experiment','Ethnography','Prototyping','Field study']
const methodRE=[/interview/i,/survey/i,/co-design|participatory design/i,/experiment/i,/ethnograph/i,/prototyp/i,/field stud/i]
const icons=[0,1,2,3,4,5,6,7,8,2,3,8,1,3,6,0,8,4,7,6,0,6,1,7,3,0,6,4]
const tagsFor=(text,re)=>re.flatMap((r,i)=>r.test(text)?[i]:[])
const common=(a,b)=>a.filter(x=>b.includes(x))
let catalog,stars,links,selected=-1,zoom=1,layoutKey='',focusTween
const seeds=[[130,190],[292,109],[326,275],[167,403],[237,584],[624,298],[823,133],[973,266],[455,470],[778,529],[988,466],[893,641],[502,208]]
function buildSky(){
 const key=JSON.stringify([s.a,skyPage])
 if(key===layoutKey)return
 layoutKey=key;selected=-1
 catalog??=P.map(([name,title,abs],id)=>({id,name,t:tagsFor(title,patterns),all:tagsFor(title+' '+abs,patterns),m:tagsFor(title+' '+abs,methodRE)}))
 const mine=tagsFor(s.a.slice(0,4).join(' '),patterns).filter(i=>i<26)
 const used=new Set(M.map(m=>m.a)),pool=catalog.filter(n=>n.t.some(i=>i<23))
 const groups=[],taken=new Set()
 for(let g=0;g<3;g++){
  const choices=themes.slice(0,23).map((_,i)=>i).filter(i=>!taken.has(i)&&pool.filter(n=>n.t.includes(i)&&!used.has(n.name)).length>8)
  const bridge=i=>pool.filter(n=>n.t.includes(i)&&groups.some(h=>n.all.includes(h))).length
  choices.sort((a,b)=>Number(mine.includes(b))-Number(mine.includes(a))||bridge(b)-bridge(a)||((a+17+skyPage)%23)-((b+17+skyPage)%23))
  const topic=choices[0];groups.push(topic);taken.add(topic)
 }
 stars=[]
 groups.forEach((topic,g)=>{
  const score=n=>common(n.t,mine).length*3+common(n.all,groups).length*2+Number(n.m.length)+Number(n.t.length>1)
  const candidates=pool.filter(n=>n.t.includes(topic)).sort((a,b)=>score(b)-score(a)||a.id-b.id)
  for(let j=0;j<[5,3,4][g];j++){
   const available=candidates.filter(n=>!used.has(n.name)),n=available[(skyPage*5+j)%available.length]
   used.add(n.name);stars.push({...n,g,topic,icon:icons[n.t.find(t=>t!==topic&&t<23)??topic]})
  }
 })
 stars.push({name:'You',g:3,t:mine,all:mine,m:tagsFor(s.a.join(' '),methodRE)})
 stars.forEach((n,i)=>{[n.x,n.y]=seeds[i];n.i=i;n.degree=0})
 links=[]
 function connect(a,b,k,label,strength,why){
  a.degree++;b.degree++
  links.push({a,b,k,label,why,len:(a.g===b.g?255:340)+[0,42,95][k]-Math.min(4,strength)*25,bend:((a.i*37+b.i*19)%69)-34})
 }
 const pairs=[]
 for(const a of stars.slice(0,12))for(const b of stars.slice(0,a.i)){
  const shared=common(a.all,b.all).filter(i=>i<26),m=common(a.m,b.m)
  if(!shared.length&&!m.length)continue
  const diff=a.g!==b.g,ma=a.m.find(x=>!b.m.includes(x)),mb=b.m.find(x=>!a.m.includes(x))
  const complementary=ma!==undefined&&mb!==undefined&&shared.length>0
  const k=diff?(complementary&&common(a.t,b.t).length?1:2):complementary?1:0
  const tag=shared.find(t=>t!==a.topic&&t!==b.topic&&t!==9)??shared[0]
  const label=m.length&&!complementary?methods[m[0]]:themes[tag]||methods[m[0]],strength=common(a.t,b.t).length*2+shared.length+m.length
  const why=k===1?label+' · '+methods[ma]+' + '+methods[mb]:k===2?label+' across '+themes[a.topic]+' and '+themes[b.topic]:label
  pairs.push({a,b,k,label,strength,why,diff,score:strength-Math.hypot(a.x-b.x,a.y-b.y)/135})
 }
 pairs.sort((a,b)=>b.score-a.score)
 const sets=stars.map(n=>n.i)
 function add(e){connect(e.a,e.b,e.k,e.label,e.strength,e.why);e.used=true;const old=sets[e.b.i];sets.forEach((v,i)=>{if(v===old)sets[i]=sets[e.a.i]})}
 for(const cross of [false,true])for(const e of pairs)if(e.diff===cross&&sets[e.a.i]!==sets[e.b.i])add(e)
 for(const cross of [true,false])for(const e of pairs)if(!e.used&&e.diff===cross&&e.a.degree<3&&e.b.degree<3&&links.length<16&&(!cross||links.filter(l=>l.a.g!==l.b.g).length<4))add(e)
 const me=stars[12],learn=tagsFor(s.a[3]||'',patterns)
 const options=stars.slice(0,12).map(n=>({n,t:common(n.all,mine),m:common(n.m,me.m)})).filter(o=>o.t.length||o.m.length)
 for(let j=0;j<3&&options.length;j++){
  const score=o=>o.t.length+o.m.length+common(o.n.t,mine).length*2-Math.hypot(o.n.x-me.x,o.n.y-me.y)/220-(links.some(l=>l.a===me&&l.b.g===o.n.g)?3:0)
  options.sort((a,b)=>score(b)-score(a))
  const {n,t,m}=options.shift(),label=themes[t.find(x=>learn.includes(x))??t[0]]||methods[m[0]]
  connect(me,n,t.some(x=>learn.includes(x))?1:0,label,t.length+m.length,'Your answers and this paper mention '+label)
 }
 relax(110)
}
function relax(rounds,held=null){
 for(let step=0;step<rounds;step++){
  for(const n of stars){n.dx=0;n.dy=0}
  function pull(a,b,f){const x=(b.x-a.x)*f,y=(b.y-a.y)*f;a.dx+=x;a.dy+=y;b.dx-=x;b.dy-=y}
  for(const l of links){const d=Math.max(1,Math.hypot(l.a.x-l.b.x,l.a.y-l.b.y));pull(l.a,l.b,(1-l.len/d)*.028)}
  for(const a of stars)for(const b of stars.slice(0,a.i)){
   const x=a.x-b.x,y=a.y-b.y,d=Math.max(1,Math.hypot(x,y))
   pull(a,b,-Math.min(.15,220/d**2))
   if(Math.abs(x)<176&&Math.abs(y)<112){
    if(176-Math.abs(x)<112-Math.abs(y)){const f=(176-Math.abs(x))*.42*Math.sign(x||1);a.dx+=f;b.dx-=f}
    else{const f=(112-Math.abs(y))*.42*Math.sign(y||1);a.dy+=f;b.dy-=f}
   }
  }
  for(const n of stars)if(n!==held){
   const local=held?Math.exp(-Math.hypot(n.x-held.x,n.y-held.y)/165):1
   n.x=Math.max(89,Math.min(1031,n.x+local*(n.dx+(held?0:(seeds[n.i][0]-n.x)*.048+(560-n.x)*.002))))
   n.y=Math.max(57,Math.min(665,n.y+local*(n.dy+(held?0:(seeds[n.i][1]-n.y)*.048+(365-n.y)*.002))))
  }
 }
}
function meNote(){return stars[12].degree?'':'No direct keyword overlap in this group. Explore their papers or try more people.'}
function galaxy(){
 buildSky()
 return `<div class="skyBox"><button class="backMap" onclick="backMap()">← Your matches</button><div class="skyHead"><h2>Exploration</h2><div class="mapControls"><button aria-label="Zoom out" onclick="sizeMap(scaleMap/1.25)">−</button><button onclick="sizeMap(1,true,true)">Center</button><button aria-label="Zoom in" onclick="sizeMap(scaleMap*1.25)">+</button></div></div><p>Drag to explore. Select a researcher to trace their connections. ${meNote()}</p>
 <div class="viewport" tabindex="0" role="region" aria-label="Research constellation. Scroll or use arrow keys to explore. Tab to a researcher and press Enter to highlight connections. Escape clears selection."><div class="mapSize"><div class="sky ${stillSky?'paused':''}"><svg aria-hidden="true" viewBox="0 0 1120 730"><g id="dust"></g><g id="paths"></g></svg>${stars.slice(0,12).map(n=>`<button class="orb" data-i="${n.i}" style="--tone:${bg[n.i%3]};--delay:-${n.i}s" onclick="highlightSky(${n.i})"><span><img alt="" src="avatar-${n.icon}.webp">${E(n.name)}</span></button>`).join('')}<div class="sun">✦<small>You</small></div></div></div></div>
 <div id="skyPick" aria-live="polite"></div><div class="skyActions"><div class="keySky"><span>●　Resonance</span><span>◆　Catalyst</span><span>✦　Wildcard</span></div>${b(stillSky?'Resume motion':'Pause motion',"stillSky=!stillSky;document.querySelector('.sky').classList.toggle('paused',stillSky);this.textContent=stillSky?'Resume motion':'Pause motion'",'motionBtn')}${b('More people →',"skyPage++;render();document.querySelector('.skyActions .primary').focus({preventScroll:true})",'primary')}</div>
 <small>CHI 2026 papers · Lines suggest shared interests, different methods or cross-field connections. They do not confirm collaboration or attendance.</small><dialog id="skyDetailBox" aria-labelledby="skyName"></dialog></div>`
}
function describeSky(n){
 return links.filter(l=>l.a===n||l.b===n).map(l=>E((l.a===n?l.b:l.a).name)+' · '+kinds[l.k]+' · '+E(l.why)).join('<br>')
}
function highlightSky(i){
 selected=selected===i?-1:i;drawSky()
 const n=stars[selected],el=$('#skyPick')
 el.innerHTML=n?'<strong>'+E(n.name)+'</strong> '+b('View research →','skyDetail('+n.id+')','primary')+b('Clear','highlightSky('+i+')'):''
 if(n){el.querySelector('button').focus({preventScroll:true});if(el.getBoundingClientRect().bottom>innerHeight-88)el.scrollIntoView({block:'nearest'})}
 else document.querySelectorAll('.orb')[i]?.focus({preventScroll:true})
}
function drawSky(){
 const near=new Set([selected]),boxes=stars.map(n=>[n.x,n.y+10,80,50]),labels=new Set()
 const html=[],texts=[]
 for(const l of [...links].sort((a,b)=>Number(b.a.i===selected||b.b.i===selected)-Number(a.a.i===selected||a.b.i===selected))){
  const {a,b,k,bend,label}=l,on=a.i===selected||b.i===selected
  if(on){near.add(a.i);near.add(b.i)}
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,h=(a.x+b.x)/2-bend*dy/d,v=(a.y+b.y)/2+bend*dx/d
  const x=(a.x+b.x+2*h)/4,y=(a.y+b.y+2*v)/4,c=hues[k],opacity=selected<0?.64:on?1:.09
  html.push(`<g opacity="${opacity}"><path d="M${a.x} ${a.y} Q${h} ${v} ${b.x} ${b.y}" fill="none" stroke="${c}" stroke-width="${on?2.3:1.25}" stroke-dasharray="${['none','7 5','2 5'][k]}"/><circle cx="${x}" cy="${y}" r="7" fill="${c}" opacity=".1"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="${c}" font-size="15">✦</text></g>`)
  if(labels.has(label)&&!on)continue
  const w=label.length*4.6+6
  for(const off of [-17,23,-32,39]){
   const yy=y+off
   if(boxes.some(([u,v,r,t])=>Math.abs(u-x)<r+w&&Math.abs(v-yy)<t+10))continue
   boxes.push([x,yy,w,11]);labels.add(label)
   texts.push(`<text x="${x}" y="${yy}" text-anchor="middle" opacity="${selected<0||on?1:.18}" fill="${c}" stroke="#19162e" stroke-width="5" paint-order="stroke" stroke-linejoin="round" font-size="16">${E(label)}</text>`);break
  }
 }
 $('#paths').innerHTML=html.concat(texts).join('')
 document.querySelectorAll('.sky .orb,.sky .sun').forEach((el,i)=>{
  const n=stars[i];el.style.left=n.x+'px';el.style.top=n.y+'px'
  el.classList.toggle('faint',selected>=0&&!near.has(i));el.classList.toggle('lit',selected>=0&&near.has(i))
  if(i<12){el.setAttribute('aria-pressed',String(selected===i));el.setAttribute('aria-label',n.name+'. '+describeSky(n).replaceAll('<br>','. '))}
 })
}
function skyDetail(id){
 const [name,title,abstract,url]=P[id],d=$('#skyDetailBox')
 d.innerHTML='<form method="dialog"><button>Close ×</button></form><h2 id="skyName">'+E(name)+'</h2><p>'+describeSky(stars.find(n=>n.id===id))+'</p><strong>'+E(title)+'</strong><p>'+E(abstract)+'</p>'+(url.startsWith('https://doi.org/')?'<p><a href="'+E(url)+'" target="_blank" rel="noopener">Read paper ↗</a></p>':'')+b(s.saved.includes(id)?'Remove from saved':'Save researcher','skySave('+id+',this)','primary')
 d.showModal()
}
function skySave(id,button){
 const adding=!s.saved.includes(id)
 s.saved=adding?[...s.saved,id]:s.saved.filter(n=>n!==id)
 save();button.textContent=adding?'Remove from saved':'Save researcher'
 if($('#archiveSaved'))$('#archiveSaved').innerHTML=savedList()
}

let returnY=0,scaleMap=1
function backMap(){
 go('connections')
 scrollTo(0,returnY)
 $('#openMap').focus({preventScroll:true})
}
function sizeMap(value,center=false,smooth=false){
 const v=$('.viewport'),box=$('.mapSize'),map=$('.sky')
 cancelAnimationFrame(focusTween)
 const fit=Math.min(v.clientWidth/1120,v.clientHeight/730)
 const target=Math.max(fit,Math.min(2,value*fit))
 const start=zoom,x=(v.scrollLeft+v.clientWidth/2-map.offsetLeft)/zoom,y=(v.scrollTop+v.clientHeight/2-map.offsetTop)/zoom
 const then=performance.now(),animate=smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 function frame(now){
  const t=animate?Math.min(1,(now-then)/370):1,f=1-(1-t)**3
  zoom=start+(target-start)*f;scaleMap=zoom/fit
  const w=1120*zoom,h=730*zoom
  box.style.width=Math.max(w,v.clientWidth)+'px';box.style.height=Math.max(h,v.clientHeight)+'px'
  map.style.transform='scale('+zoom+')';map.style.left=Math.max(0,(v.clientWidth-w)/2)+'px';map.style.top=Math.max(0,(v.clientHeight-h)/2)+'px'
  v.scrollTo((center?x+(560-x)*f:x)*zoom-v.clientWidth/2,(center?y+(365-y)*f:y)*zoom-v.clientHeight/2)
  if(t<1)focusTween=requestAnimationFrame(frame)
 }
 frame(then)
}
function initMap(){
 const v=$('.viewport')
 let seed=9237,rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 $('#dust').innerHTML=Array.from({length:1450},(_,i)=>{
  const n=stars[i%12],x=i<32?n.x+rand()*130-65:rand()*1120,y=i<32?n.y+rand()*120-60:rand()*730
  return i<32?`<text x="${x}" y="${y}" fill="${hues[i%3]}" opacity=".55" font-size="${6+rand()*8}">✦</text>`:`<circle cx="${x}" cy="${y}" r="${.28+rand()**3}" opacity="${.12+rand()*.55}" fill="#edeaff"/>`
 }).join('')
 const old=selected;selected=-1;drawSky()
 const fit=Math.min(v.clientWidth/1120,v.clientHeight/730)
 sizeMap(Math.max(1,.78/fit),true)
 if(fit<.78)v.scrollTo(stars[12].x*zoom-v.clientWidth*.5,stars[12].y*zoom-v.clientHeight*.35)
 v.onfocusin=e=>{if(e.target.matches('.orb:focus-visible'))e.target.scrollIntoView({block:'nearest',inline:'nearest'})}
 if(old>=0)highlightSky(old)
 let drag=null,suppress=false
 v.onpointerdown=e=>{
  suppress=false
  const el=e.target.closest('.orb')
  if(!el&&e.pointerType!=='mouse')return
  const n=el?stars[+el.dataset.i]:null
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,n,u:n?n.x:v.scrollLeft,w:n?n.y:v.scrollTop}
 }
 v.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!suppress&&Math.hypot(dx,dy)<5)return
  suppress=true;v.setPointerCapture(e.pointerId)
  if(drag.n){drag.n.x=Math.min(1030,Math.max(90,drag.u+dx/zoom));drag.n.y=Math.min(655,Math.max(55,drag.w+dy/zoom));relax(3,drag.n);drawSky()}
  else v.scrollTo(drag.u-dx,drag.w-dy)
 }
 v.onpointerup=v.onpointercancel=()=>drag=null
 v.addEventListener('click',e=>{
  if(suppress&&e.detail){e.stopPropagation();suppress=false;return}
  if(!e.target.closest('.orb')&&selected>=0)highlightSky(selected)
 },true)
 v.ondragstart=e=>e.preventDefault()
 v.onkeydown=e=>{
  const m={ArrowLeft:[-90,0],ArrowRight:[90,0],ArrowUp:[0,-90],ArrowDown:[0,90]}[e.key]
  if(m){e.preventDefault();v.scrollBy(...m)}
 }
 $('.skyBox').onkeydown=e=>{if(e.key==='Escape'&&!$('#skyDetailBox').open&&selected>=0)highlightSky(selected)}
}
window.addEventListener('resize',()=>{if(page==='network')sizeMap(scaleMap)})

const prompts=['A question we share','An idea to explore','Something unexpected','Our next step']
const emptySpark=frame=>({frame,prompt:-1,who:'',note:'',edit:-1})
let spark=emptySpark(0)
function sparkHTML(message=''){
 return `<div class="sparkIntro">A photo records <b>who was there</b>. A note captures <b>why the connection mattered.</b></div>
 <form class="sparkCard" onsubmit="storeSpark(event)">
 <img id="sparkArt" alt="" src="paint-${spark.frame}.webp">
 <div class="sparkBrand">CHImistry Moment</div>
 <h2>Capture the spark</h2>
 <label for="sparkNote">What idea, question, or possibility do you want to remember?</label>
 <div class="sparkTags" role="group" aria-label="Optional writing prompts">${prompts.map((x,i)=>`<button type="button" aria-pressed="${spark.prompt===i}" onclick="pickPrompt(${i})">${x}</button>`).join('')}</div>
 <textarea id="sparkNote" required maxlength="1200" rows="4" placeholder="Write a note…" oninput="spark.note=this.value;this.setCustomValidity('')">${E(spark.note)}</textarea>
 <label for="sparkWho">Who were you with? (optional)</label>
 <input id="sparkWho" maxlength="100" value="${E(spark.who)}" placeholder="Name" oninput="spark.who=this.value">
 <button class="commitSpark">${spark.edit<0?'Save moment':'Save changes'}</button>
 ${spark.edit<0?'':'<button type="button" onclick="resetSpark()">Cancel</button>'}
 <small>Only on this device. No photo needed.</small></form>
 <div role="status" tabindex="-1" id="sparkStatus">${message}</div>
 ${s.moments?.length?'<h2>My moments</h2>'+s.moments.map((m,i)=>`<div class="savedSpark" style="--accent:${bg[m.frame]}"><small>${names[m.frame]} · ${new Date(m.date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</small>
 ${m.who?'<h3>'+E(m.who)+'</h3>':''}${m.prompt>=0?'<b>'+prompts[m.prompt]+'</b>':''}<p>${E(m.note)}</p>${b('Edit','editSpark('+i+')')}${b('Delete','deleteSpark('+i+')')}</div>`).join(''):''}`
}
function pickPrompt(i){
 spark.prompt=spark.prompt===i?-1:i
 document.querySelectorAll('.sparkTags button').forEach((el,j)=>el.setAttribute('aria-pressed',j===spark.prompt))
 $('#sparkNote').placeholder=['We both wondered…','What if we tried…','I didn’t expect…','We’ll follow up by…'][spark.prompt]||'Write a note…'
}
function showSpark(message='',target='#sparkStatus'){
 $('#sparkBox').innerHTML=sparkHTML(message)
 selectFrame(spark.frame)
 $(target).focus()
 $(target).scrollIntoView({block:'center'})
}
function resetSpark(message=''){spark=emptySpark(spark.frame);showSpark(message)}
function storeSpark(e){
 e.preventDefault()
 const note=$('#sparkNote').value.trim()
 if(!note){$('#sparkNote').setCustomValidity('Write a note before saving.');$('#sparkNote').reportValidity();return}
 const {frame,prompt,edit}=spark
 s.moments??=[]
 const item={frame,prompt,note,who:$('#sparkWho').value.trim(),date:s.moments[edit]?.date||Date.now()}
 if(edit<0)s.moments.unshift(item);else s.moments[edit]=item
 save();resetSpark('✦ Moment saved.')
}
function editSpark(i){
 if(spark.note.trim()&&spark.edit!==i&&!confirm('Discard your unsaved draft?'))return
 spark={...s.moments[i],edit:i};showSpark('','#sparkNote')
}
function deleteSpark(i){
 if(!confirm('Delete this moment from this device?'))return
 s.moments.splice(i,1);save()
 if(spark.edit===i)spark=emptySpark(spark.frame)
 else if(spark.edit>i)spark.edit--
 showSpark('Moment deleted.')
}
