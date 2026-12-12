/* Six original, user-controlled motion studies. The slider sets input progress.
   Each render function can be tried independently with a normalized value, 0–1. */
const motionStudy=(()=>{
  const clamp=x=>Math.max(0,Math.min(1,x))
  const ease=x=>1-Math.pow(1-clamp(x),3)
  const range=(n,func)=>Array.from({length:n},(_,i)=>func(i)).join('')
  const dot=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'
  const rect=(x,y,w,h,r,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>'
  const word=(x,y,size,s,fill='#fff')=>'<text x="'+x+'" y="'+y+'" font-weight="650" fill="'+fill+'" font-size="'+size+'" text-anchor="middle">'+s+'</text>'
  const modules={
    '3D / WebGL':{
      name:'空间视差',help:'模拟镜头横移。前景、中景和背景的位移比为 5∶2∶1，试着找出离你最近的一层。',
      render(t){
        const u=2*t-1
        return '<defs><radialGradient id="gem" cx=".34" cy=".24" r=".74"><stop stop-color="#f5faff"/><stop offset=".52" stop-color="#669cff"/><stop offset="1" stop-color="#3c2ab9"/></radialGradient></defs>'+
          range(9,i=>rect(28+i*48-u*15,18,22,144,11,'#3e466a'))+
          dot(221-u*30,88,65,'url(#gem)')+dot(141-u*75,124,37,'#ff9066')+dot(330-u*75,54,19,'#bedbfd')
      }
    },
    '滚动叙事':{
      name:'滚动分镜',help:'把滑杆当作一段滚动距离。前半段打开画框，后半段才出现标题。反向拖动可以检查两段如何衔接。',
      render(t){
        const p=clamp(t*1.8),w=126+p*354,h=94+86*p,k=ease((t-.48)/.52)
        return '<defs><clipPath id="frame">'+rect(240-w/2,90-h/2,w,h,24-p*24,'white')+'</clipPath></defs><g clip-path="url(#frame)">'+
          rect(0,0,480,180,0,'#7263e3')+dot(326,42,29+13*p,'#ffdaa2')+
          '<path d="M0 180V128L130 60 248 142 380 88 480 90V180Z" fill="#42379f"/><path d="M0 180V150L128 115 209 146 281 129 400 78 480 123V180Z" fill="#191944"/>'+
          '<g opacity="'+k+'">'+word(240,154-28*k,38,'Horizon')+'</g></g>'
      }
    },
    '微交互':{
      name:'指针吸附',help:'移动白色指针。接近中心时按钮内层轻轻偏移，外圈始终固定，对应稳定的点击范围。',
      render(t){
        const x=46+388*t,dx=x-240
        const pull=dx*.32*Math.pow(clamp(1-Math.abs(dx)/128),1.3)
        return '<g stroke="#a4b0d5" stroke-width="1.5" stroke-dasharray="4 4">'+rect(144,46,192,88,44,'none')+'</g>'+
          rect(162+pull,58,156,64,32,'#5b78ff')+word(240+pull,98,22,'Explore')+
          '<path d="M'+x+' 94l10 47 10-17 18 17 8-9-18-16 18-7Z" fill="white" stroke="#121629" stroke-linejoin="round" stroke-width="3"/>'
      }
    },
    '创意排版':{
      name:'文字错峰',help:'每个字母比前一个晚一点入场。拖到中间暂停，比较同一帧里各字母的高度和透明度。',
      render(t){
        return rect(65,137,350,1,0,'#8588a8')+range(6,i=>{
          const p=ease((t-i*.095)/.525)
          return '<g opacity="'+(.07+.93*p)+'">'+word(108+i*53,140-31*p,67,'MOTION'[i],i<3?'white':'#a3b5ff')+'</g>'
        })
      }
    },
    '游戏化体验':{
      name:'镜头跟随',help:'上方是全程位置，框内是镜头范围。拖动滑杆，让橙色标记先出发，观察镜头怎样追上它并在终点前停下。',
      render(t){
        const marker=60+t*1080,camera=clamp((t-.18)/.64)*720
        return rect(54,24,372,3,1.5,'#5a6288')+rect(54+camera*.31,13,149,25,5,'#8292e569')+
          dot(54+marker*.31,25,6,'#ffa06c')+rect(0,60,480,120,0,'#28355e')+
          '<g transform="translate(-'+camera+' 0)">'+
          range(17,i=>dot(72*i+22,79+(i%2)*77,9+i%4,'#49649b')+rect(i*72,114,41,4,2,'#a5c7fe'))+
          dot(1140,116,25,'#80f5c3')+dot(1140,116,15,'#28355e')+
          '<path d="M'+(marker-17)+' 98l37 18-37 18 8-18Z" fill="#ff9155" stroke="#ffd4b7" stroke-width="2"/></g>'
      }
    },
    '动效组件':{
      name:'按钮状态过渡',help:'拖动查看提交、等待、完成三个阶段。圆环表达进度，最后的对勾确认完成，实际产品中应由请求结果决定状态。',
      render(t){
        const w=182-108*ease(t/.26),k=clamp((t-.24)/.54),done=clamp((t-.78)/.22)
        return rect(240-w/2,53,w,74,37,done>0?'#087c5a':'#4b69ef')+
          '<g opacity="'+(1-clamp(t*7))+'">'+word(240,98,24,'Submit')+'</g>'+
          '<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="5"><circle cx="240" cy="90" r="23" stroke-dasharray="'+(145*k)+' 160" transform="rotate(-90 240 90)" opacity="'+(1-done)*clamp(t*4)+'"/><path d="m220 89 14 14 27-29" stroke-dasharray="'+(60*done)+' 70" opacity="'+clamp(done*12)+'"/></g>'
      }
    }
  }
  return (parent,tag)=>{
    const m=modules[tag]
    if(!m)return
    const panel=document.createElement('details')
    panel.className='lab'
    panel.innerHTML='<summary>站内练习 · '+m.name+'<span aria-hidden="true"></span></summary><p>'+m.help+'</p><svg viewBox="0 0 480 180" aria-hidden="true"></svg><label><input type="range" min="0" max="100" aria-label="'+m.name+'进度" value="42"><output></output></label><a href="https://github.com/wulinjun007/web-motion-inspiration/blob/gh-pages/labs.js" rel="noopener noreferrer" target="_blank">查看本站练习源码 ↗</a>'
    parent.append(panel)
    const slider=panel.querySelector('input')
    function draw(){
      panel.querySelector('svg').innerHTML=m.render(Number(slider.value)/100)
      panel.querySelector('output').textContent=slider.value+'%'
    }
    slider.addEventListener('input',draw)
    panel.addEventListener('toggle',()=>{
      if(panel.open){draw();panel.scrollIntoView({block:'nearest',behavior:'instant'})}
    })
  }
})()
