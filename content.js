(()=>{
'use strict';
const KEY='channelShuffleQueue'; let state=null, busy=false, transitioning=false, lastAdvance=0; let prefs={auto:true,end:"stop",hideFullscreen:true};
const get=async()=> (await browser.storage.local.get(KEY))[KEY];
const save=async()=>browser.storage.local.set({[KEY]:state});
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const channel=()=>{const m=location.pathname.match(/^\/(?:@[^/]+|channel\/[^/]+|c\/[^/]+|user\/[^/]+)/);return m?m[0]:null;};
const id=()=>new URL(location.href).searchParams.get('v');
const player=()=>document.querySelector('#movie_player');
const mainVideo=()=>player()?.querySelector('video.html5-main-video');
const ad=()=>!!player()?.matches('.ad-showing,.ad-interrupting');
const api=()=>player()?.wrappedJSObject;
const actualId=()=>{try{return api()?.getVideoData?.()?.video_id||id();}catch{return id();}};
const tabKey='channelShuffleActiveToken';
const log=(message)=>{console.info('[ChannelShuffle]',message);status(message);};
const owned=()=>{if(!state||location.pathname!=='/watch')return false;const token=new URL(location.href).searchParams.get('csq');if(token===state.token)sessionStorage.setItem(tabKey,token);return sessionStorage.getItem(tabKey)===state.token&&actualId()===state.items[state.index]?.id;};
let completed=null, retryAt=0;
const isFullscreen=()=>!!(document.fullscreenElement||document.mozFullScreenElement||player()?.classList.contains('ytp-fullscreen'));
let pendingPageSync=null;
const pageSyncKey='channelShufflePageSync';
const syncPage=()=>{
  const p=pendingPageSync;
  if(!p||transitioning||isFullscreen()||ad()||!owned()||actualId()!==p.target||state?.token!==p.token)return;
  const v=mainVideo(); if(!v||v.seeking||v.ended)return;
  pendingPageSync=null;
  const time=Math.max(0,Math.floor(v.currentTime||0));
  sessionStorage.setItem(pageSyncKey,JSON.stringify({target:p.target,token:p.token,time,paused:v.paused,rate:v.playbackRate,volume:v.volume,muted:v.muted,created:Date.now()}));
  const url='/watch?v='+p.target+'&csq='+encodeURIComponent(p.token)+(time?'&t='+time+'s':'');
  location.replace(url);
};
// Restore playback preferences after a real page navigation.
const restorePageSync=()=>{
  let p;try{p=JSON.parse(sessionStorage.getItem(pageSyncKey)||'null');}catch{}
  if(!p)return;
  if(Date.now()-p.created>60000||id()!==p.target){sessionStorage.removeItem(pageSyncKey);return;}
  const v=mainVideo();if(!v||ad()||v.readyState<1||actualId()!==p.target)return;
  sessionStorage.removeItem(pageSyncKey);
  v.playbackRate=p.rate;v.volume=p.volume;v.muted=p.muted;
  if(Number.isFinite(v.duration)&&Math.abs(v.currentTime-p.time)>2)v.currentTime=Math.min(p.time,v.duration);
  if(p.paused)v.pause();else v.play().catch(()=>{});
};
setInterval(()=>{restorePageSync();syncPage();},500);
document.addEventListener('fullscreenchange',()=>setTimeout(syncPage,250));

const go=async(i)=>{if(transitioning||!state||i<0||i>=state.items.length)return false;transitioning=true;const old=state.index,target=state.items[i].id,token=state.token,url='/watch?v='+target+'&csq='+encodeURIComponent(token);try{sessionStorage.setItem(tabKey,token);state.index=i;await save();pendingPageSync=null;if(location.pathname==='/watch'&&mainVideo()&&!isFullscreen()){const v=mainVideo();sessionStorage.setItem(pageSyncKey,JSON.stringify({target,token,time:0,paused:false,rate:v.playbackRate,volume:v.volume,muted:v.muted,created:Date.now()}));completed=null;location.assign(url);return true;}if(location.pathname==='/watch'&&mainVideo()){const v=mainVideo(),rate=v.playbackRate,volume=v.volume,muted=v.muted;for(let attempt=0;attempt<2;attempt++){try{const el=api();if(typeof el?.loadVideoById!=='function')break;el.loadVideoById(target);for(let n=0;n<20;n++){await sleep(250);if(state?.token!==token)return false;if(actualId()===target&&(target!==id()||!mainVideo()?.ended)){history.replaceState(history.state,'',url);pendingPageSync={target,token};const next=mainVideo();if(next){next.playbackRate=rate;next.volume=volume;next.muted=muted;next.play().catch(()=>{});}completed=null;render();return true;}}}catch(e){console.warn('[ChannelShuffle] internal switch failed',e);}}if(document.fullscreenElement||player()?.classList.contains('ytp-fullscreen')){if(state?.token===token){state.index=old;await save();}log('Next video could not load in fullscreen. Exit fullscreen to retry.');return false;}}completed=null;location.assign(url);return true;}catch(e){if(state?.token===token){state.index=old;await save();}log('Playback switch failed: '+e.message);return false;}finally{transitioning=false;}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const duration=s=>{const p=s.trim().split(':');return p.every(x=>/^\d+$/.test(x))?p.reduce((a,b)=>a*60+Number(b),0):null;};
const collect=()=>{const out=[];for(const card of document.querySelectorAll('ytd-rich-item-renderer,ytd-grid-video-renderer,ytd-video-renderer,yt-lockup-view-model')){const a=card.querySelector('a[href*="/watch?v="],a[href*="/shorts/"]');if(!a)continue;const u=new URL(a.href,location.origin),short=u.pathname.startsWith('/shorts/'),v=short?u.pathname.split('/')[2]:u.searchParams.get('v');if(!/^[\w-]{11}$/.test(v||''))continue;const title=card.querySelector('#video-title, h3, .yt-lockup-metadata-view-model__title')?.textContent?.trim()||a.getAttribute('aria-label')||v;const d=card.querySelector('ytd-thumbnail-overlay-time-status-renderer #text, .yt-badge-shape__text, badge-shape')?.textContent?.trim()||'';const live=/live|upcoming|premiere/i.test(d)||!!card.querySelector('[overlay-style="LIVE"],[overlay-style="UPCOMING"]');out.push({id:v,title,short,live,seconds:duration(d),watched:!!card.querySelector('ytd-thumbnail-overlay-resume-playback-renderer')});}return out;};
const panel=document.createElement('aside');panel.id='cs-panel';panel.innerHTML=`<button id="cs-toggle">ChannelShuffle</button><section hidden><strong>ChannelShuffle · Experimental</strong><div id="cs-status"></div><label>Queue size <select id="cs-size"><option>10</option><option selected>25</option><option>50</option><option>100</option><option value="all">All discovered</option></select></label><label><input type="checkbox" id="cs-shorts"> Include Shorts (visible only)</label><label><input type="checkbox" id="cs-live"> Include live / upcoming</label><label><input type="checkbox" id="cs-watched"> Skip videos with visible watch progress</label><label>Minimum minutes <input id="cs-min" type="number" min="0" value="0"></label><label>Maximum minutes (0 = unlimited) <input id="cs-max" type="number" min="0" value="0"></label><label><input type="checkbox" id="cs-auto" checked> Automatically play next video</label><label><input type="checkbox" id="cs-hide-fullscreen" checked> Hide ChannelShuffle in fullscreen</label><label>End of queue <select id="cs-end"><option value="stop">Stop</option><option value="repeat">Repeat</option><option value="shuffle">Reshuffle</option></select></label><button id="cs-create">Shuffle channel</button><div class="cs-controls"><button id="cs-prev">Previous</button><button id="cs-resume">Resume</button><button id="cs-next">Next</button></div><button id="cs-reshuffle">Reshuffle queue</button><button id="cs-clear">Clear queue</button><ol id="cs-list"></ol></section>`;document.documentElement.append(panel);
const $=s=>panel.querySelector(s), status=s=>$('#cs-status').textContent=s;
function render(){ $('#cs-create').disabled=!channel()||busy;$('#cs-list').replaceChildren();for(const [i,v] of (state?.items||[]).entries()){const li=document.createElement('li'),b=document.createElement('button');b.textContent=(i===state.index?'▶ ':'')+v.title;b.onclick=()=>go(i);li.append(b);$('#cs-list').append(li);}status(state?`${state.index+1} / ${state.items.length} videos`:channel()?'Open the channel Videos tab for best results.':'Visit a channel to create a queue.');}
$('#cs-toggle').onclick=()=>{const s=panel.querySelector('section');s.hidden=!s.hidden;render();};
$('#cs-create').onclick=async()=>{if(busy||!channel())return;const base=channel();if(!location.pathname.endsWith('/videos')&&!location.pathname.endsWith('/shorts')&&!location.pathname.endsWith('/streams')){status('Open the channel Videos tab, then click Shuffle channel again.');return;}busy=true;$('#cs-create').disabled=true;const found=new Map();const old=scrollY;try{let stagnant=0;for(let n=0;n<60&&stagnant<4;n++){if(channel()!==base)throw Error('Channel changed');const before=found.size;for(const v of collect())found.set(v.id,v);stagnant=found.size===before?stagnant+1:0;status(`Discovering videos: ${found.size}`);window.scrollTo(0,document.documentElement.scrollHeight);await sleep(1000);}const min=Number($('#cs-min').value)*60,max=Number($('#cs-max').value)*60;if(min<0||max<0||(max&&max<min))throw Error('Invalid duration range');let items=shuffle([...found.values()].filter(v=>(!v.short||$('#cs-shorts').checked)&&(!v.live||$('#cs-live').checked)&&(!v.watched||!$('#cs-watched').checked)&&(!(min||max)||(v.seconds!==null&&v.seconds>=min&&(!max||v.seconds<=max)))));const size=$('#cs-size').value;if(size!=='all')items=items.slice(0,Number(size));if(!items.length)throw Error('No matching videos found');state={token:crypto.randomUUID(),items,index:0,channel:base};await save();await go(0);}catch(e){status(e.message);window.scrollTo(0,old);}finally{busy=false;$('#cs-create').disabled=false;}};
$('#cs-prev').onclick=()=>go((state?.index??0)-1);$('#cs-next').onclick=()=>go((state?.index??-1)+1);$('#cs-resume').onclick=()=>go(state?.index??0);$('#cs-clear').onclick=async()=>{state=null;sessionStorage.removeItem(tabKey);completed=null;await browser.storage.local.remove(KEY);render();};$('#cs-reshuffle').onclick=async()=>{if(!state)return;state.items=shuffle(state.items);state.index=0;await go(0);};
const syncVisibility=()=>{const fullscreen=!!(document.fullscreenElement||document.mozFullScreenElement||player()?.classList.contains("ytp-fullscreen"));panel.classList.toggle("cs-fullscreen-hidden",prefs.hideFullscreen&&fullscreen);};
document.addEventListener("fullscreenchange",syncVisibility);
document.addEventListener("mozfullscreenchange",syncVisibility);
document.addEventListener("yt-navigate-finish",syncVisibility);
setInterval(syncVisibility,500);
syncVisibility();
const savePrefs=()=>browser.storage.local.set({channelShufflePrefs:prefs});
$('#cs-auto').onchange=()=>{prefs.auto=$('#cs-auto').checked;savePrefs();};
$('#cs-hide-fullscreen').onchange=()=>{prefs.hideFullscreen=$('#cs-hide-fullscreen').checked;syncVisibility();savePrefs();};
$('#cs-end').onchange=()=>{prefs.end=$('#cs-end').value;savePrefs();};
const advance=async()=>{if(transitioning||!owned()||ad()||!prefs.auto||Date.now()<retryAt)return;const key=state.token+':'+state.index;if(completed===key)return;completed=key;let next=state.index+1;if(next>=state.items.length){if(prefs.end==='stop'){log('Queue complete');return;}next=0;if(prefs.end==='shuffle')state.items=shuffle(state.items);}log('Advancing to queued video '+(next+1));if(!await go(next)){completed=null;retryAt=Date.now()+15000;}};
const finished=()=>{const v=mainVideo();if(!v)return false;let ended=false;try{ended=api()?.getPlayerState?.()===0;}catch{}return v.ended||ended||(v.paused&&Number.isFinite(v.duration)&&v.duration>0&&v.currentTime>=v.duration-0.25);};
let boundVideo=null,errorSince=0;
const onEnded=()=>{if(owned()&&!ad())advance();};
document.addEventListener('ended',e=>{if(e.target===mainVideo())onEnded();},true);
setInterval(()=>{const v=mainVideo();if(v!==boundVideo){boundVideo?.removeEventListener('ended',onEnded);boundVideo=v;v?.addEventListener('ended',onEnded);}if(!owned()||ad()||transitioning||!prefs.auto){errorSince=0;return;}if(finished()){advance();return;}const error=player()?.querySelector('.ytp-error');if(error&&error.getClientRects().length&&state.index+1<state.items.length){if(!errorSince)errorSince=Date.now();if(Date.now()-errorSince>5000){errorSince=0;advance();}}else errorSince=0;},500);
browser.storage.local.get('channelShufflePrefs').then(r=>{prefs={...prefs,...r.channelShufflePrefs};$('#cs-auto').checked=prefs.auto;$('#cs-end').value=prefs.end;$('#cs-hide-fullscreen').checked=prefs.hideFullscreen;syncVisibility();});
browser.storage.onChanged.addListener(async(changes,area)=>{if(area==='local'&&changes.channelShufflePrefs){prefs={auto:true,end:'stop',hideFullscreen:true,...changes.channelShufflePrefs.newValue};$('#cs-auto').checked=prefs.auto;$('#cs-end').value=prefs.end;$('#cs-hide-fullscreen').checked=prefs.hideFullscreen;syncVisibility();}if(area==='local'&&changes[KEY]){state=changes[KEY].newValue||null;if(!busy)render();}});document.addEventListener('yt-navigate-finish',()=>{if(!busy)render();});get().then(s=>{state=s||null;render();});
})();
