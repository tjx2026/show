'use strict';
const $=s=>document.querySelector(s);
let content={seven:[]},episode=0;
function showHuman(){
 const video=$('#human-seven'),empty=$('#human-empty');video.pause();
 const ready=content.seven.some(r=>r.id===episode&&r.available);video.hidden=!ready;empty.hidden=ready;
 if(ready){const base=`media/human2robot/six/${String(episode).padStart(6,'0')}`;video.src=base+'_gripper_reviewed.mp4';video.poster=base+'_gripper_reviewed_poster.jpg';video.load()}
 else{video.removeAttribute('src');video.removeAttribute('poster');video.load();empty.querySelector('h3').textContent=`EP${String(episode).padStart(2,'0')} · 视频准备中`}
 const bar=$('#human-episodes');bar.replaceChildren();for(let i=0;i<5;i++){const b=document.createElement('button');b.textContent=String(i).padStart(2,'0');b.classList.toggle('active',episode===i);b.setAttribute('aria-pressed',episode===i);b.onclick=()=>{episode=i;showHuman()};bar.append(b)}
}
new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)e.target.pause()}),{threshold:0}).observe($('#human-seven'));
fetch('content.json').then(r=>{if(!r.ok)throw Error('content');return r.json()}).then(data=>{content=data;content.seven ||= [];showHuman()}).catch(()=>{$('#human-seven').hidden=true;$('#human-empty').hidden=false;$('#human-empty h3').textContent='素材目录加载失败，请刷新重试。'});

fetch('simulation.json').then(response => {
  if (!response.ok) throw new Error('Simulation catalog unavailable');
  return response.json();
}).then(rows => {
  const bar = $('#sim-episodes');
  const video = $('#sim-video');
  function select(row) {
    video.pause();
    video.src = `media/simulation/${row.task}.mp4`;
    video.poster = `media/simulation/${row.task}.jpg`;
    video.load();
    for (const button of bar.querySelectorAll('button')) {
      const active = button.dataset.task === row.task;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active);
    }
  }
  for (const row of rows) {
    const button = document.createElement('button');
    button.dataset.task = row.task;
    button.textContent = `${row.task} · ${row.title}`;
    button.onclick = () => select(row);
    bar.append(button);
  }
  select(rows[0]);
}).catch(() => {
  $('#sim-status').hidden = false;
  $('#sim-status').textContent = '仿真任务加载失败，请刷新重试。';
});
