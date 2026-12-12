'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const paths={
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10"/>',
 pointer:'<path d="m4 4 6.8 16 2-7.2L20 11 4 4Zm10 10 6 6"/>',
 curve:'<path d="M4 18C4 5 20 19 20 6"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="4" r="2"/>',
 search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16.3 16.3 5 5"/>',
 bookmark:'<path d="M6.5 3h11A1.5 1.5 0 0 1 19 4.5V21l-7-4.5L5 21V4.5A1.5 1.5 0 0 1 6.5 3Z"/>',
 shuffle:'<path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2.25 0 3.75-1.8 5-3.4M14 9c1.2-1.8 2.8-3 4-3h3l-3-3m3 3-3 3"/>',
 arrow:'<path d="M5 19 19 5M6.5 5H19v12.5"/>',
 up:'<path d="M12 20V4M5 11l7-7 7 7"/>',
 down:'<path d="M12 4v16m-7-7 7 7 7-7"/>',
 right:'<path d="m9 5 7 7-7 7"/>',
 grid:[4,14].map(x=>[4,14].map(y=>'<rect x="'+x+'" y="'+y+'" width="6" height="6" rx="1.3"/>').join('')).join(''),
 list:'<path d="M4 5.5h16M4 12h16M4 18.5h16"/>',
 pause:'<path d="M8.8 6v12m6.4-12v12" stroke-width="4"/>',
 play:'<path d="M7 4.5v15L19 12Z" stroke-linejoin="round" fill="currentColor"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 link:'<path d="M9 15l6-6m-6 0 4-4a4.25 4.25 0 0 1 6 6l-3 3m-1 1-4 4a4.25 4.25 0 0 1-6-6l3-3"/>',
 star:'<path d="m12 3 2.9 6 6.5.8-4.7 4.7 1.2 6.4L12 18l-5.9 2.9 1.2-6.4-4.7-4.7L9.1 9Z"/>',
 code:'<path d="m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18"/>'
}
const icon=k=>'<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">'+paths[k]+'</svg>'
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const savedStorage='motion-gallery:saved-v1'
let saved=new Set(), persistent=true
try{const list=JSON.parse(localStorage.getItem(savedStorage));if(Array.isArray(list))saved=new Set(list)}catch{persistent=false}
const detail=$('#detail'),search=$('#search'),cards=$('#cards'),query=$('#query')
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ext=' target="_blank" rel="noopener noreferrer"'
const gh='https://github.com/'
const home=gh+'wulinjun007/web-motion-inspiration'
const labels={cases:'网站案例',projects:'GitHub 项目',resources:'灵感资源',saved:'我的收藏'}
const groups={
 cases:['全部','3D / WebGL','滚动叙事','微交互','创意排版','游戏化体验','动效组件'],
 projects:['全部','完整作品','3D 与着色器','滚动与转场','界面交互','图形与动画'],
 resources:['全部','灵感画廊','交互流程','3D 与图形','教程与组件'],
 saved:['全部','网站案例','GitHub 项目','灵感资源']
}
const allCases=(window.cases||[]).map(c=>({...c,kind:'cases',img:'./assets/'+c.id+(['lusion','bruno','unseen'].includes(c.id)?'.webp':'.svg')}))
const allProjects=(window.projects||[]).map(c=>({...c,id:'repo-'+c.repo.replace('/','-'),url:gh+c.repo,kind:'projects'}))
const allResources=(window.resources||[]).map((c,i)=>({...c,kind:'resources',color:i%6}))
const library=[...allCases,...allProjects,...allResources]
const byId=new Map(library.map(c=>[c.id,c]))
const memberships=c=>c.id==='reactbits'||c.id==='aceternity'
const archive={cases:allCases,projects:allProjects,resources:[...allResources,...allCases.filter(memberships)]}
const ready=allCases.length&&allProjects.length&&allResources.length
let page='cases',tag='全部',layout=0,toastTimeout,opened=null,lastFocus,priorSearch=false
function toast(msg){
  const box=$('#toast')
  box.textContent=msg; box.classList.add('show'); clearTimeout(toastTimeout)
  toastTimeout=setTimeout(()=>box.classList.remove('show'),2000)
}
function button(c){
  const on=saved.has(c.id),label=on?'取消收藏':'收藏'
  return '<button class="save icon" data-save="'+c.id+'" aria-label="'+label+' '+esc(c.name)+'" title="'+label+'" aria-pressed="'+on+'">'+icon('bookmark')+'</button>'
}
function thumb(c){
  if(c.img)return '<div class="cover"><img src="'+c.img+'" loading="lazy" alt=""></div>'
  if(c.kind==='projects'){
    const idx=groups.projects.indexOf(c.tag)
    return '<div class="symbol code code'+idx+'">'+icon(['code','grid','cube','shuffle','pointer','curve'][idx])+'</div>'
  }
  return '<div class="symbol hue'+c.color+'">'+esc(c.name.slice(0,2))+'</div>'
}
const outside=c=>'<a class="visit" aria-label="打开 '+esc(c.name)+' 原站" title="新标签页打开" href="'+c.url+'"'+ext+'>'+icon('arrow')+'</a>'
function card(c){
  const visual=c.kind==='cases'
  return '<article class="card '+(visual?'visual':'compact')+'">'+thumb(c)+
    button(c)+'<div class="info"><div class="title"><h2><button data-open="'+c.id+'">'+esc(c.name)+'</button></h2>'+outside(c)+'</div>'+
    (visual?'<p>'+c.tag+'<span>·</span>'+esc(c.subtitle)+'</p>':'<p>'+esc(c.summary)+'</p><div class="meta">'+esc(c.tag)+(c.stars?' <span>'+icon('star')+' '+c.stars.toLocaleString('en-US')+'</span>':'')+'</div>')+
    (c.id==='patatap'?'<small>含闪烁画面</small>':'')+'</div></article>'
}
function updateCount(){
  const n=[...saved].filter(id=>byId.has(id)).length
  $('#savedLink b').textContent=n||''
  $('#savedLink').setAttribute('aria-label','我的收藏，'+n+' 项')
}
function updateCards(){
  updateCount()
  let pool=page==='saved'?[...saved].reverse().map(id=>byId.get(id)).filter(Boolean):archive[page]
  let shown=pool.filter(c=>tag==='全部'||(page==='saved'?labels[c.kind]===tag:(memberships(c)&&page==='resources'?'教程与组件':c.tag)===tag))
  $('#count').textContent=shown.length+({cases:' 个案例',projects:' 个项目',resources:' 个资源',saved:' 项收藏'})[page]
  cards.className=(layout===1?'rows':'tiles')+' '+page
  cards.innerHTML=shown.map(card).join('')
  if(!shown.length)cards.innerHTML='<div class="empty">'+icon('bookmark')+'<h2>'+(pool.length?'这个分类暂无收藏':'先收藏一个喜欢的动效')+'</h2><p>点击书签图标，稍后在这里找到它。</p>'+(pool.length?'<button class="primary" data-reset>查看全部收藏</button>':'<a class="primary" href="#cases">浏览网站案例</a>')+'</div>'
  if(!ready)cards.innerHTML='<div class="empty"><h2>部分资料没有加载成功</h2><p>请检查网络，然后重新加载页面。</p><button class="primary" data-retry>重新加载</button></div>'
  $('#notice').textContent=({cases:'封面为原创视觉示意。点击卡片看拆解，点击箭头访问原站。',projects:'Star 数记录于 2026 年 12 月 13 日，仅供了解关注度。使用前请核对各仓库及素材许可。',resources:'部分平台需要登录，或对部分内容收费。',saved:''})[page]
  $('#surprise').disabled=!allCases.length
}
function refresh(){
  $('#hero').hidden=page!=='cases'
  $('#lead').hidden=page==='cases'
  $('#lead h1').textContent=labels[page]
  $('#lead p').textContent=({projects:'从完整作品到动效工具，沿着具体交互读代码。',resources:'按创作场景找灵感、交互流程和教程。',saved:persistent?'仅保存在本浏览器，再点书签即可移除。':'当前浏览器无法持久保存，收藏仅在本页有效。'})[page]||''
  for(let a of $$('nav a, #savedLink'))a.hash==='#'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')
  $('#filters').innerHTML=groups[page].map(v=>'<button aria-pressed="'+(v===tag)+'">'+v+'</button>').join('')
  $('#filters').scrollTo({left:0,behavior:'instant'})
  updateCards()
}
function toggleSave(id){
  saved.has(id)?saved.delete(id):saved.add(id)
  try{localStorage.setItem(savedStorage,JSON.stringify([...saved]));persistent=true}catch{persistent=false}
  updateCount()
  $$('[data-save]').filter(b=>b.dataset.save===id).forEach(b=>{
    let action=saved.has(id)?'取消收藏':'收藏'
    b.setAttribute('aria-pressed',saved.has(id)); b.setAttribute('title',action); b.setAttribute('aria-label',action+' '+byId.get(id).name)
  })
  const text=persistent?(saved.has(id)?'已加入收藏':'已取消收藏'):'浏览器限制存储，收藏仅在本页有效'
  if(detail.open)$('#dialogStatus').textContent=text
  else toast(text)
  if(page==='saved'){
    const index=$$('#cards [data-save]').findIndex(b=>b.dataset.save===id)
    updateCards()
    if(!detail.open)($$('#cards [data-save]')[Math.min(index,$$('#cards [data-save]').length-1)]||$('#cards .empty a, #cards .empty button'))?.focus()
  }
}
function display(c,fromHash=false){
  if(!c)return
  if(!detail.open&&!search.open)lastFocus=document.activeElement
  if(search.open){priorSearch=true;search.close()}
  opened=c
  const project=c.kind==='projects',related=project?allCases.filter(v=>v.repo===c.repo):[]
  if(!fromHash)history.pushState({sheet:true},'','#'+page+'/'+c.id)
  const label=project?'查看 GitHub 仓库':(c.id==='zentry'?'查看获奖存档':c.kind==='cases'?'体验原站':'访问资源')
  detail.innerHTML='<div class="sheet"><button class="icon close" aria-label="关闭详情" autofocus>'+icon('close')+'</button>'+
    (c.img?thumb(c):'')+'<div class="body"><div class="micro">'+c.tag+(c.creator?' · '+esc(c.creator):'')+(project?' · '+c.stars.toLocaleString('en-US')+' Stars':'')+'</div>'+
    '<h2 id="detail-title">'+esc(c.name)+'</h2><p>'+esc(c.summary)+'</p>'+
    (c.note?'<p class="note">'+esc(c.note)+'</p>':'')+
    '<div class="interact"><a class="primary" href="'+c.url+'"'+ext+'>'+label+icon('arrow')+'</a>'+button(c)+'<button class="icon copy" title="复制详情链接" aria-label="复制详情链接">'+icon('link')+'</button><span role="status" id="dialogStatus"></span></div>'+
    '<h3>'+(project?'动手试试':'怎么体验')+'</h3><p>'+esc(c.watch)+'</p><h3>设计建议</h3><p>'+esc(c.tip)+'</p>'+
    (project?'<p class="projectPath">'+esc(c.repo)+'</p>':'<a class="repo" href="'+gh+c.repo+'"'+ext+'>'+icon('code')+'<span><b>'+esc(c.repo)+'</b><small>'+esc('GitHub · '+c.relation)+'</small></span>'+icon('arrow')+'</a>')+
    (c.extra?'<a class="link more" href="'+c.extra+'"'+ext+'>'+esc(c.extraLabel||'补充参考')+icon('arrow')+'</a>':'')+
    (related.length?'<h3>关联案例</h3>'+related.map(v=>'<button class="related link" data-open="'+v.id+'">'+esc(v.name)+icon('right')+'</button>').join(''):'')+
    '</div></div>'
  if(c.kind==='cases'&&typeof motionStudy==='function')motionStudy(detail.querySelector('.body'),c.tag)
  if(!detail.open)detail.showModal()
  detail.scrollTop=0
  $('#detail .close').focus({preventScroll:true})
  document.title=c.name+' · Motion Gallery'
}
function closeDetail(){
  if(history.state?.sheet&&opened)history.back()
  else{
    if(opened)history.replaceState(null,'','#'+page)
    hideDetail()
  }
}
function hideDetail(){
  opened=null
  if(detail.open)detail.close()
  if(priorSearch){priorSearch=false;startSearch(false)}
  else if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})
  else $('#gallery').focus({preventScroll:true})
  document.title='Motion Gallery · '+(page==='cases'?'网页动效图鉴':labels[page])
}
function route(init=false){
  let [p,id]=location.hash.slice(1).split('/')
  const anchor=p==='gallery'
  if(anchor)p=page
  if(!Object.hasOwn(labels,p))p='cases'
  if(init||page!==p){
    page=p;tag='全部'
    refresh()
    if(!anchor)window.scrollTo(0,0)
  }
  if(byId.has(id))display(byId.get(id),true)
  else if(detail.open)hideDetail()
  if(!detail.open)document.title='Motion Gallery · '+(page==='cases'?'网页动效图鉴':labels[page])
}
function results(){
  const key=query.value.toLowerCase().trim().replace(/\s/g,'')
  const matches=library.filter(c=>[c.name,c.repo,c.kind==='projects'?'GitHub':'',c.subtitle,c.tag,c.creator,c.note,c.keywords,c.summary,c.relation,c.watch,c.tip].join(' ').toLowerCase().replace(/\s/g,'').includes(key))
  const recommended=['bruno','linear','obys','repo-greensock-GSAP','three-examples'].map(id=>byId.get(id)).filter(Boolean)
  $('#results').innerHTML='<div class="micro" role="status">'+(key?'找到 '+matches.length+' 个结果':'推荐探索')+'</div>'+
    (key?matches:recommended).map(c=>'<button class="result" data-open="'+c.id+'">'+thumb(c)+'<span><b>'+esc(c.name)+'</b><small>'+labels[c.kind]+' · '+c.tag+'</small></span>'+icon('right')+'</button>').join('')+
    (!matches.length?'<div class="empty"><h2>没有找到匹配内容</h2><p>试试「滚动」「Three.js」或「按钮」。</p><button class="link" data-clear>清空搜索</button></div>':'')
  $('#results').scrollTop=0
}
function startSearch(clear=true){
  if(detail.open)return
  if(clear){lastFocus=document.activeElement;query.value=''}
  results()
  if(!search.open)search.showModal()
  query.focus()
}
$('#filters').onclick=e=>{
  if(!e.target.matches('button'))return
  tag=e.target.textContent
  e.target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
  $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b===e.target))
  updateCards()
}
const layouts=$$('#layout button')
layouts.forEach((b,i)=>b.onclick=()=>{layout=i;layouts.forEach(btn=>btn.setAttribute('aria-pressed',btn===b));updateCards()})
$('#surprise').onclick=()=>{
  const pool=allCases.filter(v=>v.id!=='patatap'&&v.id!==$('#surprise').dataset.last)
  const item=pool[Math.floor(Math.random()*pool.length)]
  $('#surprise').dataset.last=item.id
  display(item)
}
$('#searchButton').onclick=()=>startSearch()
$('#cancel').onclick=()=>search.close()
query.oninput=results
document.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(search.open&&e.key==='Escape'){e.preventDefault();search.close();return}
  if(((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!search.open&&!detail.open)){e.preventDefault();startSearch()}
  else if(search.open){
    const choices=[query,...$$('.result')],i=choices.indexOf(document.activeElement)
    if(e.key==='Enter'&&i===0){e.preventDefault();choices[1]?.click()}
    if(['ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();choices[(i+(e.key==='ArrowDown'?1:-1)+choices.length)%choices.length].focus()
    }
  }
})
document.addEventListener('click',async e=>{
  const b=e.target.closest('button,a')
  if(!b)return
  if(b.dataset.open)display(byId.get(b.dataset.open))
  else if(b.dataset.save)toggleSave(b.dataset.save)
  else if(b.matches('.close'))closeDetail()
  else if(b.matches('[data-clear]')){query.value='';results();query.focus()}
  else if(b.matches('[data-retry]'))location.reload()
  else if(b.matches('[data-reset]')){tag='全部';refresh()}
  else if(b.matches('.copy')){
    const status=$('#dialogStatus')
    try{await navigator.clipboard.writeText(location.href);status.textContent='链接已复制'}
    catch{
      const input=document.createElement('input');input.readOnly=true;input.value=location.href
      status.textContent='请手动复制';status.append(input);input.select()
    }
  }else if(b.matches('header a')&&b.hash==='#'+page){tag='全部';refresh();scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})}
})
detail.oncancel=e=>{e.preventDefault();closeDetail()}
for(const d of [search,detail])d.addEventListener('click',e=>{
  if(e.target!==d)return
  const r=d.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d===detail?closeDetail():search.close()
})
$('#up').onclick=()=>scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})
$('#about').onclick=()=>{
  lastFocus=document.activeElement
  detail.innerHTML='<div class="sheet"><button class="icon close" aria-label="关闭" autofocus>'+icon('close')+'</button><div class="body"><h2 id="detail-title">关于 Motion Gallery</h2><p>从一个打动你的交互出发，去原站试一遍，再带着具体问题阅读相关项目。网站收录 '+allCases.length+' 个案例、'+allProjects.length+' 个 GitHub 项目与 '+archive.resources.length+' 个灵感入口。React Bits、Aceternity UI 同时归入案例和资源。</p><h3>如何阅读</h3><p>站内封面是为原理和氛围制作的插图，实际效果请看原站。案例附有作者公开的作品、专项工具或独立的同类实现，代码链接下方标注了具体关系。设计建议可用作练习。项目许可与第三方素材权利请分别向原作者核对。</p><h3>收录与更新</h3><p>资料核查于 2026 年 12 月 13 日。网站可能改版，部分外部服务需要验证或登录。收藏仅保存在当前浏览器，本页搜索在设备上完成。</p><a class="link more" href="'+home+'/blob/gh-pages/SOURCES.md"'+ext+'>查看来源与项目索引 '+icon('arrow')+'</a><a class="link more" href="'+home+'/blob/gh-pages/TOP20.md"'+ext+'>GitHub 检索记录 '+icon('arrow')+'</a></div></div>'
  detail.showModal()
}
window.addEventListener('hashchange',()=>route())
window.addEventListener('storage',e=>{
  if(e.key!==savedStorage&&e.key!==null)return
  try{saved=new Set(JSON.parse(e.newValue)||[]);updateCards();if(opened)display(opened,true)}catch{}
})
route(true)

function stage(){
  const canvas=$('#object'),poster=$('#poster'),play=$('#play'),btns=$$('.modes button')
  let draw,mode=0,t=0,x=0,y=0,tx=0,ty=0,id=0,prev=0,paused=reduce.matches,visible=true
  const alt=['蓝紫色的立体光带环绕成无限符号','琥珀色的立体三角结','紫红色的扭转花环']
  try{draw=sculpture(canvas)}catch{}
  function paint(){
    if(draw){draw(t,mode,x,y);poster.hidden=true;canvas.hidden=false}
    else{poster.hidden=false;canvas.hidden=true;poster.src='./assets/hero'+mode+'.webp';poster.alt=alt[mode];play.hidden=true}
  }
  function frame(now){
    id=0
    if(paused||!draw||!visible||document.hidden||detail.open||search.open||page!=='cases')return
    const dt=prev?Math.min(50,now-prev):17
    if(dt>=16){
      prev=now;t+=dt*.00032
      const k=1-Math.exp(-dt/145)
      x+=(tx-x)*k;y+=(ty-y)*k;paint()
    }
    id=requestAnimationFrame(frame)
  }
  function sync(){
    cancelAnimationFrame(id);prev=0
    play.setAttribute('aria-label',paused?'播放动效':'暂停动效');play.title=play.getAttribute('aria-label')
    play.innerHTML=icon(paused?'play':'pause')
    if(draw&&!paused)id=requestAnimationFrame(frame)
  }
  play.onclick=()=>{paused=!paused;sync()}
  reduce.addEventListener('change',e=>{paused=e.matches;sync()})
  btns.forEach((b,i)=>b.onclick=()=>{
    mode=i;t=0;x=y=tx=ty=0
    btns.forEach((v,n)=>v.setAttribute('aria-pressed',n===i))
    canvas.setAttribute('aria-label',alt[i]);paint()
  })
  canvas.addEventListener('pointermove',e=>{
    if(paused)return
    const r=canvas.getBoundingClientRect()
    tx=((e.clientX-r.left)/r.width-.5)*.72;ty=((e.clientY-r.top)/r.height-.5)*.56
  })
  for(const event of ['pointerleave','pointercancel','pointerup'])canvas.addEventListener(event,()=>tx=ty=0)
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=null;paint();sync()})
  canvas.addEventListener('webglcontextrestored',()=>{try{draw=sculpture(canvas);play.hidden=!draw;paint();sync()}catch{}})
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)paint();sync()}).observe($('#art'))
  new ResizeObserver(()=>{if(page==='cases')paint()}).observe($('#art'))
  const track=new MutationObserver(sync)
  for(const dialog of [detail,search])track.observe(dialog,{attributes:true,attributeFilter:['open']})
  document.addEventListener('visibilitychange',sync)
  paint();sync()
}
stage()
