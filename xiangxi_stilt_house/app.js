(() => {
  const $ = id => document.getElementById(id);
  const navItems = [...document.querySelectorAll('.nav-item')];
  const panels = [...document.querySelectorAll('.exhibit-section')];
  const sectionNames = ['ARCHITECTURE OVERVIEW','STRUCTURAL EXPLORATION','TRADITIONAL CRAFT','ARCHITECTURAL CULTURE','IMMERSIVE SCENES','GESTURE INTERACTION'];
  let activeSection = 0, toastTimer;
  function showToast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1900)}
  function switchSection(index, announce=true){index=(index+6)%6;activeSection=index;navItems.forEach((b,i)=>b.classList.toggle('active',i===index));panels.forEach((p,i)=>p.classList.toggle('active',i===index));$('sectionNumber').textContent=String(index+1).padStart(2,'0')+' / 06';$('sectionEnglish').textContent=sectionNames[index];if(announce)showToast('已切换至：'+navItems[index].querySelector('span').textContent);}
  navItems.forEach((b,i)=>b.addEventListener('click',()=>switchSection(i)));

  const partInfo={roof:['屋顶','坡屋顶与出檐构成建筑醒目的外部轮廓。屋面形式、材料和细部做法会因地域与具体建筑而不同。','观察重点：屋面轮廓与檐口'],frame:['主体木构','木柱、梁枋等构件共同形成建筑骨架，墙体、门窗与室内空间依附其间。','观察重点：木构架与围护部分'],balcony:['外廊与栏杆','外廊是室内外之间的过渡空间，可联系不同房间，也为日常活动提供场所。','观察重点：外廊与生活空间'],stilts:['架空支撑','部分楼层通过立柱等构件抬高，适应坡地高差，并改善建筑下部的通风条件。','观察重点：立柱、斜撑与地形']};
  document.querySelectorAll('.hotspot').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.hotspot').forEach(x=>x.classList.remove('active'));btn.classList.add('active');const v=partInfo[btn.dataset.part];$('partDetail').innerHTML=`<b>${v[0]}</b><span>${v[1]}</span><small>${v[2]}</small>`;showToast('已展开'+v[0]+'细节');}));

  const cultureDetails=[['地域环境','观察山地坡势、溪流与聚落之间的关系。可思考建筑如何顺应高差、利用地形组织空间。'],['生活空间','从外廊、房间与架空层出发，想象家庭起居、邻里交往及日常劳作如何发生。'],['营造技艺','留意木材、梁柱、榫卯与斜撑等元素，理解传统建造依赖材料特性与工匠经验。'],['保护传承','思考传统建筑测绘、日常维护、活态使用与文化传播之间的联系。']];
  document.querySelectorAll('.culture-grid article').forEach((card,i)=>card.addEventListener('click',()=>{document.querySelectorAll('.culture-grid article').forEach(x=>x.classList.remove('selected'));card.classList.add('selected');$('cultureDetail').innerHTML=`<b>${cultureDetails[i][0]} · 延伸观察</b><span>${cultureDetails[i][1]}</span>`;}));

  const layerDetails={all:['整体结构 · 从上到下观察','屋顶承担遮蔽作用，主体木构组织室内空间，架空支撑适应坡地高差。观察时可沿着“屋面—梁柱—立柱”的顺序理解各部分如何共同组成建筑。'],roof:['屋顶层 · 遮蔽与排水','坡屋顶形成建筑鲜明的轮廓，屋面坡度有助于雨水排放，出檐则能在一定程度上遮挡雨水与日晒。具体屋面材料、脊饰和做法会随地区与建筑年代变化。'],body:['主体木构 · 空间的骨架','柱、梁、枋等木构件构成主要承重骨架，门窗和墙体围合出生活空间。观察主体时，可以留意柱网的排列、开间关系，以及外廊如何连接室内外。'],stilts:['架空支撑 · 顺应山地高差','部分楼层由立柱抬高，形成架空空间。立柱与斜撑共同帮助稳定结构，也使建筑能够适应不平整的坡地。不同吊脚楼的支撑方式并不完全相同，应结合具体实例理解。']};
  document.querySelectorAll('.layer-btn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.layer-btn').forEach(x=>x.classList.toggle('active',x===btn));const layer=btn.dataset.layer;$('layerIllustration').dataset.focus=layer==='all'?'':layer;$('layerIllustration').setAttribute('aria-label',layer==='all'?'完整结构':btn.textContent+'结构层');$('layerDetail' in window? 'layerDetail':'structureDetail').innerHTML=`<b>${layerDetails[layer][0]}</b><span>${layerDetails[layer][1]}</span>`;showToast(layer==='all'?'已显示完整结构':'已突出显示'+btn.textContent+'层');}));
  const craftData={
    window:{title:'花窗 · 光影与通透',desc:'木格花窗兼具采光、通风与装饰作用。不同纹样形成富有节奏的虚实关系。',svg:`<rect x="60" y="25" width="240" height="250" rx="3" fill="#765238"/><rect x="77" y="42" width="206" height="216" fill="#d8c49e" stroke="#4b3525" stroke-width="8"/><g stroke="#765238" stroke-width="8" fill="none"><path d="M180 45 V255 M80 150 H280 M105 70 L255 230 M255 70 L105 230 M110 45 L180 110 L250 45 M110 255 L180 190 L250 255"/></g><circle cx="180" cy="150" r="28" fill="none" stroke="#a27a49" stroke-width="7"/>`},
    joint:{title:'榫卯 · 木构连接智慧',desc:'榫卯是传统木作中常见的连接方式，通过构件之间的形状咬合实现连接。此处为概念示意，并非特定建筑节点复原。',svg:`<rect x="35" y="90" width="290" height="70" rx="3" fill="#a77b4d" stroke="#5d412c" stroke-width="6"/><rect x="145" y="35" width="70" height="230" rx="3" fill="#795638" stroke="#4c3828" stroke-width="6"/><path d="M145 115 H215 V160 H145Z" fill="#d3b17c" stroke="#4c3828" stroke-width="4"/><path d="M35 125 H145 M215 125 H325" stroke="#e0c18a" stroke-width="4"/>`},
    bracket:{title:'木构支承 · 层层承托',desc:'梁、柱及相关支承构件共同传递屋面和楼层荷载。具体构件组合应以对应建筑的测绘资料为准。',svg:`<path d="M55 75 H305 V115 H55Z" fill="#62452e"/><path d="M95 115 H265 V155 H95Z" fill="#9b7045"/><path d="M125 155 H235 V195 H125Z" fill="#c19a64"/><path d="M170 195 H190 V275 H170Z" fill="#715137"/><path d="M75 75 L115 115 L95 155 L55 115Z" fill="#b68b58" stroke="#63472e" stroke-width="4"/><path d="M285 75 L245 115 L265 155 L305 115Z" fill="#b68b58" stroke="#63472e" stroke-width="4"/>`}
  };
  document.querySelectorAll('.craft-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.craft-tab').forEach(x=>x.classList.toggle('active',x===btn));const d=craftData[btn.dataset.craft];$('craftTitle').textContent=d.title;$('craftDescription').textContent=d.desc;$('craftArt').innerHTML=`<svg viewBox="0 0 360 300" role="img" aria-label="${d.title}">${d.svg}</svg>`;}));
  document.querySelectorAll('.scene-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.scene-tab').forEach(x=>x.classList.toggle('active',x===btn));const s=btn.dataset.scene;$('landscapeScene').className='landscape-scene '+s;$('sceneLabel').textContent={day:'晨光初起 · 山色清朗',dusk:'暮色渐染 · 炊烟轻起',night:'月色入山 · 灯火映楼'}[s];}));


  // Illustrated field notes: each card opens a large image with a longer explanation.
  const imageModal=$('imageModal');
  function closeImageModal(){imageModal.classList.remove('open');imageModal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
  document.querySelectorAll('.visual-card, .model-card').forEach(card=>card.addEventListener('click',()=>{
    $('modalImage').src=card.dataset.image;$('modalImage').alt=card.dataset.title;$('modalTitle').textContent=card.dataset.title;$('modalDescription').textContent=card.dataset.desc;
    imageModal.classList.add('open');imageModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  }));
  imageModal.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',closeImageModal));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&imageModal.classList.contains('open'))closeImageModal()});

  // Mouse/touch pan and wheel zoom are strictly 2D transforms.
  const surface=$('panSurface'), art=$('illustrationArt');let panX=0,panY=0,scale=1,drag=null;
  function applyPan(){art.style.transform=`translate(${panX}px,${panY}px) scale(${scale})`}
  surface.addEventListener('pointerdown',e=>{if(e.target.closest('.hotspot'))return;drag={x:e.clientX-panX,y:e.clientY-panY};surface.setPointerCapture(e.pointerId)});
  surface.addEventListener('pointermove',e=>{if(!drag)return;panX=e.clientX-drag.x;panY=e.clientY-drag.y;applyPan()});
  surface.addEventListener('pointerup',()=>drag=null);surface.addEventListener('pointercancel',()=>drag=null);
  surface.addEventListener('wheel',e=>{e.preventDefault();scale=Math.max(.85,Math.min(1.55,scale+(e.deltaY<0?.06:-.06)));applyPan()},{passive:false});
  function resetView(){panX=0;panY=0;scale=1;applyPan();showToast('2D画面已恢复初始位置')}

  // MediaPipe Hands: 1-5 fingers on one hand, 6 fingers by combining both hands.
  // A fist resets the 2D view. Mouse/touch drag and wheel remain available as alternatives.
  let hands=null,stream=null,running=false,frameCount=0,lastAction=0,lastGesture='',combo=0;
  function fingerCount(lm){
    const tips=[8,12,16,20],pips=[6,10,14,18];
    let count=tips.reduce((n,t,i)=>n+(lm[t].y<lm[pips[i]].y-.025?1:0),0);
    // Thumb direction is evaluated relative to the palm, accounting for mirrored camera preview.
    const wrist=lm[0].x, thumbTip=lm[4].x, thumbJoint=lm[2].x;
    const thumbOut=Math.abs(thumbTip-thumbJoint)>.055 && Math.abs(thumbTip-wrist)>.16;
    if(thumbOut) count++;
    return count;
  }
  function drawHand(allHands){const c=$('cameraOverlay'),ctx=c.getContext('2d'),v=$('camera');if(c.width!==v.videoWidth||c.height!==v.videoHeight){c.width=v.videoWidth||320;c.height=v.videoHeight||240}ctx.clearRect(0,0,c.width,c.height);if(!allHands?.length)return;const links=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];allHands.forEach((lm,idx)=>{ctx.strokeStyle=idx?'#c6d7a0':'#e0c18a';ctx.lineWidth=2;links.forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(lm[a].x*c.width,lm[a].y*c.height);ctx.lineTo(lm[b].x*c.width,lm[b].y*c.height);ctx.stroke()});ctx.fillStyle=idx?'#e1edc7':'#f3d8a4';lm.forEach(p=>{ctx.beginPath();ctx.arc(p.x*c.width,p.y*c.height,3,0,Math.PI*2);ctx.fill()})})}
  const detailSelectors=['.hotspot','.layer-btn','.craft-tab','.culture-grid article','.scene-tab',null];
  let detailCursor=0,previousPalmX=null,lastSwipeAt=0,lastPinchDistance=null,lastPinchAt=0,openPalmSince=0,openPalmZoomed=false;
  function cycleCurrentDetail(direction){
    const selector=detailSelectors[activeSection];
    if(!selector){showToast('当前展区没有可循环的细节选项');return}
    const items=[...document.querySelectorAll(`[data-panel="${['overview','structure','craft','culture','scenes','gesture'][activeSection]}"] ${selector}`)];
    if(!items.length)return;
    detailCursor=(detailCursor+direction+items.length)%items.length;
    items[detailCursor].click();
    const label=items[detailCursor].textContent.trim().replace(/\s+/g,' ').slice(0,18)||`第${detailCursor+1}项`;
    $('gestureCurrent').textContent=`当前操作：已${direction>0?'前进':'返回'}到「${label}」`;
  }
  function thumbPose(lm){
    const other=[8,12,16,20].every((tip,i)=>lm[tip].y>lm[[6,10,14,18][i]].y-.005);
    if(!other)return '';
    if(lm[4].y<lm[3].y-.09)return 'thumb-up';
    if(lm[4].y>lm[3].y+.10)return 'thumb-down';
    return '';
  }
  function onResults(results){
    const all=results.multiHandLandmarks||[];drawHand(all);
    if(!all.length){lastGesture='';previousPalmX=null;lastPinchDistance=null;openPalmSince=0;$('gestureFeedback').textContent='未检测到手部，请将手掌放入摄像头范围';return}
    const counts=all.map(fingerCount),total=counts.reduce((a,b)=>a+b,0),now=Date.now();
    const fist=counts.length===1&&counts[0]===0;
    if(fist){if(lastGesture!=='fist'&&now-lastAction>850){resetView();combo++;lastAction=now;$('gestureCurrent').textContent='当前操作：画面已复位'}$('gestureFeedback').textContent='识别到握拳：已重置当前画面';lastGesture='fist';return}

    // Thumb up/down cycles the interactive details in the current exhibit.
    if(all.length===1){const pose=thumbPose(all[0]);if(pose&&now-lastAction>850&&lastGesture!==pose){cycleCurrentDetail(pose==='thumb-up'?1:-1);lastAction=now;lastGesture=pose;$('gestureFeedback').textContent=pose==='thumb-up'?'拇指向上：下一个细节':'拇指向下：上一个细节';return}}

    // Pinch distance controls zoom on the 2D overview illustration.
    if(all.length===1){const lm=all[0],d=Math.hypot(lm[4].x-lm[8].x,lm[4].y-lm[8].y);
      if(d<.12){if(lastPinchDistance!==null&&now-lastPinchAt>260){const delta=d-lastPinchDistance;if(Math.abs(delta)>.012){scale=Math.max(.78,Math.min(1.85,scale+(delta<0?-.055:.055)));applyPan();$('gestureFeedback').textContent=delta<0?'捏合手指：缩小插画':'张开手指：放大插画';$('gestureCurrent').textContent=`当前操作：插画缩放 ${Math.round(scale*100)}%`;lastPinchAt=now}}lastPinchDistance=d;lastGesture='pinch';return
      } else {lastPinchDistance=null}
    }

    // Horizontal palm swipe moves between adjacent exhibition sections.
    if(all.length===1){const x=all[0][9].x;if(previousPalmX!==null){const dx=x-previousPalmX;if(Math.abs(dx)>.19&&now-lastSwipeAt>1100){const direction=dx>0?1:-1;switchSection(activeSection+direction);lastSwipeAt=now;lastAction=now;lastGesture='swipe';$('gestureFeedback').textContent=direction>0?'手掌向右挥动：下一展区':'手掌向左挥动：上一展区';$('gestureCurrent').textContent='当前操作：展区已切换';previousPalmX=x;return}}previousPalmX=x}

    // One open palm held steady toggles a gentle inspection zoom.
    const openPalm=all.length===1&&counts[0]>=4;
    if(openPalm){if(!openPalmSince)openPalmSince=now;if(now-openPalmSince>1350&&!openPalmZoomed&&now-lastAction>1000){scale=openPalmZoomed?1:Math.max(scale,1.18);openPalmZoomed=true;applyPan();lastAction=now;$('gestureFeedback').textContent='张开手掌停留：已进入细节观察视图';$('gestureCurrent').textContent='当前操作：细节观察模式，可再次握拳复位';lastGesture='hold-open';return}}else{openPalmSince=0;openPalmZoomed=false}

    // 1-5 fingers on one hand, or 6 fingers total across two hands, select exhibits.
    const target=(all.length===1&&total>=1&&total<=5)?total:(all.length===2&&total===6?6:0);
    if(target&&now-lastAction>900&&lastGesture!=='n'+target){switchSection(target-1);combo++;lastAction=now;lastGesture='n'+target;$('gestureFeedback').textContent=`识别到${target}指${target===6?'（双手合计）':''}：已切换至${navItems[target-1].querySelector('span').textContent}`;$('gestureCurrent').textContent=`当前操作：${navItems[target-1].querySelector('span').textContent}`}
    else if(!target&&lastGesture!=='swipe'){$('gestureFeedback').textContent=all.length===2?'双手已识别，请合计伸出6指':'可伸出1—5指、比拇指、捏合或左右挥手';}
  }
  async function processFrame(){if(!running)return;frameCount++;try{if(frameCount%2===0&&$('camera').readyState>=2&&hands)await hands.send({image:$('camera')})}catch(e){console.warn(e)}if(running)requestAnimationFrame(processFrame)}
  async function startCamera(){if(running)return;if(!navigator.mediaDevices?.getUserMedia){showToast('当前环境不支持摄像头，请使用 localhost 或 HTTPS');return}try{$('cameraButton').textContent='正在启动…';$('cameraStatus').textContent='CONNECTING';stream=await navigator.mediaDevices.getUserMedia({video:{width:320,height:240,frameRate:{ideal:20,max:24}},audio:false});$('camera').srcObject=stream;await $('camera').play();if(!window.Hands)throw new Error('MediaPipe Hands 加载失败，请检查网络');hands=new window.Hands({locateFile:file=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`});hands.setOptions({maxNumHands:2,modelComplexity:1,minDetectionConfidence:.65,minTrackingConfidence:.6});hands.onResults(onResults);running=true;$('cameraPlaceholder').style.display='none';$('cameraStatus').textContent='CAMERA ONLINE';$('stageStatus').textContent='手势识别运行中';$('cameraButton').textContent='停止手势识别';$('gestureFeedback').textContent='摄像头已启动：单手1—5指切换展区，双手合计6指进入手势说明';showToast('手势识别已启动');processFrame()}catch(err){console.error(err);stopCamera();$('cameraButton').textContent='启动失败，请检查权限';$('cameraStatus').textContent='CAMERA ERROR';showToast('摄像头启动失败：请检查权限和网络')}}
  function stopCamera(){running=false;if(hands){try{hands.close()}catch(e){}hands=null}if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}$('camera').srcObject=null;$('cameraPlaceholder').style.display='flex';$('cameraStatus').textContent='OFFLINE';$('stageStatus').textContent='展馆待启动';$('cameraButton').textContent='启动手势识别';$('gestureFeedback').textContent='等待识别手势…';$('cameraOverlay').getContext('2d').clearRect(0,0,$('cameraOverlay').width,$('cameraOverlay').height)}
  $('cameraButton').addEventListener('click',()=>running?stopCamera():startCamera());$('gestureStart').addEventListener('click',()=>{switchSection(5,false);if(!running)startCamera()});
  window.addEventListener('beforeunload',stopCamera);
  switchSection(0,false);
})();
