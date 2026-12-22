(()=> {
  'use strict';
  const video=document.getElementById('angel-motion'),button=document.getElementById('motion-toggle');
  if(!video||!button)return;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData=navigator.connection?.saveData===true;
  let requestedPause=false,visible=!document.hidden,allowMotion=!preference.matches&&!saveData;
  const sync=()=>{
    const playing=!video.paused&&!video.ended;
    video.classList.toggle('is-playing',playing);
    button.textContent=playing?'Pause motion':'Play motion';
    button.setAttribute('aria-pressed',String(!playing));
    button.hidden=!allowMotion;
  };
  async function start(){
    if(!allowMotion||requestedPause||!visible)return;
    if(!video.getAttribute('src')) video.src=video.dataset.src;
    video.muted=true;
    try{await video.play()}catch{/* Browser may require a user action; keep poster. */}
    sync();
  }
  button.addEventListener('click',()=>{
    if(video.paused){requestedPause=false;start()}
    else{requestedPause=true;video.pause();sync()}
  });
  video.addEventListener('play',sync);video.addEventListener('pause',sync);
  video.addEventListener('error',()=>{video.classList.remove('is-playing');button.hidden=true});
  document.addEventListener('visibilitychange',()=>{visible=!document.hidden;if(!visible)video.pause();else start()});
  const preferenceChange=()=>{allowMotion=!preference.matches&&!saveData;if(!allowMotion){video.pause();video.removeAttribute('src');video.load();sync()}else start()};
  if(preference.addEventListener)preference.addEventListener('change',preferenceChange);
  else preference.addListener?.(preferenceChange);
  if(allowMotion){button.hidden=false;start()}else sync();
})();
