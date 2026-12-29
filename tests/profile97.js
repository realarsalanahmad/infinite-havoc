{
 const native=document.createElement,frame=requestAnimationFrame
 let controls={},made=0,queue=[],event={preventDefault(){},key:'Enter'}
 requestAnimationFrame=f=>queue.push(f)
 document.createElement=()=>{made++;return {querySelector:s=>controls[s]??={style:stub(),blur(){}},showModal(){},close(){this.onclose()},remove(){}}}
 account.joined95=false;assert(!ready97);orient36();assert.equal(made,0)
 assert(!canFull97());$('skip97').onclick();assert(ready97);assert.equal(made,1)
 document.createElement=native
 let old=totals[9]
 controls['#age95'].value='0';controls['#alias95'].value='   ';controls['.cta95'].onclick(event);controls.form.onsubmit(event)
 assert(account.joined95);assert.equal(account.name,'Riftwalker');assert.equal(mode,'home');assert.equal(totals[9],old);assert(ui.innerHTML.includes('play14'))
 document.createElement=native
 const create=native
 document.createElement=()=>({querySelector:s=>controls[s],showModal(){},close(){this.onclose()},remove(){}})
 welcome95(true);controls['#alias95'].value='Nova<>';controls['#age95'].value='20';controls['#age95'].oninput()
 document.createElement=create
 controls['#alias95'].onkeydown(event)
 assert.equal(account.name,'Nova');assert.equal(account.age95,20);assert.equal(totals[9],old)
 assert(JSON.parse(localStorage.gbRain).account.joined95)
 requestAnimationFrame=frame
 console.log('Fullscreen gate, windowed fallback, lobby, empty name, duplicate guard, profile Enter and persistence OK')
}
{
 const prev=requestAnimationFrame
 let jobs=[],writes=0,setSize=r.setDrawingBufferSize
 requestAnimationFrame=f=>jobs.push(f)
 r.setDrawingBufferSize=()=>writes++
 for(const [w,h] of [[568,320],[844,390],[1024,768],[2400,1080],[1920,1080],[960,540]]){
  innerWidth=w;innerHeight=h;queueResize97();queueResize97()
  assert.equal(jobs.length,1)
  while(jobs.length)jobs.shift()()
  resize()
  assert(Math.abs(c.aspect-w/h)<1e-8)
 }
 assert.equal(writes,6)
 requestAnimationFrame=prev;r.setDrawingBufferSize=setSize
 console.log('6 camera aspect ratios and resize coalescing OK')
}
