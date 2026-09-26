'use strict';
// A quiet, optional linear promenade underneath the open neighborhood.
const releaseData=D.release;
const entrance=document.createElement('section');entrance.className='release-cover';
entrance.innerHTML=`<img src="${releaseData.cover}" alt="碰碰车大道封面：蓝天、STOP路牌与挥手的女孩"><div><span>486 / THE STREET IS STILL OPEN</span><h2>不用到达，<br>已经在这里。</h2><p>可以拐进任何一扇门。<br>也可以只是一直往下走。</p><a href="#endlessWalk">今晚，继续散步 ↓</a></div><small>正式版 · 2026.09</small>`;
$('#worldMapView').prepend(entrance);
document.querySelector('.brand').setAttribute('title','碰碰车大道 · 正式版');
const promenade=document.createElement('section');promenade.id='endlessWalk';promenade.className='endless-walk';
promenade.innerHTML=`<header class="walk-heading"><span>THE LONG WAY HOME / 没有末班车</span><h2>再往前走一点。</h2><p>街上的原话、墙上的图，还有不必解释的停顿。<br>走到底，下一段路会自己出现。</p><div class="promenade-tools"><button id="walkAuto" aria-pressed="true">自动续路：开</button><button id="walkBackMap">回地图</button><button id="nightRadio">听一点夜里的声音 ♫</button></div></header><div id="walkPages"></div><div id="walkSentinel"><button id="walkMore">再走一段 ↓</button><p>精选材料会重新相遇，每次搭配都不一样。</p></div>`;
$('#worldMapView').appendChild(promenade);
let walkRound=0,walkAutomatic=true,walkBusy=false,quoteCursor=0;
let quoteOrder=[...releaseData.walkQuotes].sort(()=>Math.random()-.5);
function nextWalkQuote(){if(quoteCursor>=quoteOrder.length){quoteCursor=0;quoteOrder.sort(()=>Math.random()-.5)}return quoteOrder[quoteCursor++]}
function extendWalk(){if(walkBusy||activeWorldRoom)return;walkBusy=true;walkRound++;
 const photos=[...D.photos].sort(()=>Math.random()-.5).slice(0,3),quotes=[nextWalkQuote(),nextWalkQuote(),nextWalkQuote()];
 const page=document.createElement('article');page.className='walk-page';
 page.innerHTML=`<div class="walk-mile"><span>第 ${String(walkRound).padStart(2,'0')} 段路</span><i></i><small>${['风把一句话吹到了这里','你刚好路过','灯还没有熄灭','不必把所有事情说完'][walkRound%4]}</small></div><div class="walk-collage">${photos.map((p,i)=>`<div class="walk-pair"><button class="walk-photo" data-photo="${p.id}" style="--lean:${[-3,2,-1][i]}deg"><img loading="lazy" src="${p.src}" alt="${escapeHTML(p.title)}"><span>${escapeHTML(p.title)} ${p.motion?'／一小段循环':''}</span></button><blockquote><p>${escapeHTML(quotes[i].text)}</p><footer>${escapeHTML(quotes[i].name)} · ${quotes[i].date}<button data-context="${quotes[i].i}">原话的前后文 ↗</button></footer></blockquote></div>`).join('')}</div>${walkRound%3===1?`<button class="dj-window" id="dj-window-${walkRound}" data-dj-secret><img loading="lazy" src="${releaseData.dj}" alt="DJ小女孩照片集里的一帧蓝色夜景"><span>窗里好像有人。<small>轻轻敲一下 ↗</small></span></button>`:`<div class="walk-breath"><span>· · ·</span><p>${['没有新消息的时候，街道也存在。','你可以把这一段路走得很慢。','这一页不需要结论。'][walkRound%3]}</p><button data-world="rest">在这里歇一会儿</button></div>`}`;
 $('#walkPages').appendChild(page);walkBusy=false;
}
$('#walkMore').addEventListener('click',extendWalk);
$('#walkAuto').addEventListener('click',()=>{walkAutomatic=!walkAutomatic;$('#walkAuto').textContent='自动续路：'+(walkAutomatic?'开':'关');$('#walkAuto').setAttribute('aria-pressed',String(walkAutomatic));if(walkAutomatic)extendWalk()});
$('#walkBackMap').addEventListener('click',()=>$('#mapViewport').scrollIntoView({behavior:motionOn?'smooth':'instant',block:'center'}));
new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&walkAutomatic)extendWalk()},{rootMargin:'600px'}).observe($('#walkSentinel'));
extendWalk();
document.addEventListener('click',e=>{if(e.target.closest('[data-dj-secret]'))show('窗里的蓝色 / DJ小女孩',`<img class="secret-photo" src="${releaseData.dj}" alt="DJ小女孩的照片集预览"><p class="reader-meta">来自本地《DJ小女孩的照片集》预览图。今晚只悄悄开一扇窗。</p><div class="dialog-actions"><button data-room="DJ小女孩">敲敲她的房门 ↗</button></div>`)});
let piano;
function nightRadio(){show('夜间收音机 / 只在你按下播放时响起',`<h2 class="reader-title">让钢琴替街道说一会儿话。</h2><p>Gymnopédie No. 1<br>Erik Satie ／ Kevin MacLeod 演奏与编配</p>${releaseData.music?'<button class="radio-toggle" id="pianoToggle">'+(piano&&!piano.paused?'暂停钢琴':'播放钢琴')+'</button><label class="radio-volume">音量 <input id="pianoVolume" type="range" min="0" max="100" value="'+Math.round((piano?.volume??.35)*100)+'"></label>':'<p>当前版本未内嵌录音，可从下方来源页面试听。</p>'}<p class="reader-meta">这是一段外来声音，不是聊天原始录音。录音未剪辑。可一边听，一边继续逛。</p><p class="radio-credit">“Gymnopedie No. 1” — Kevin MacLeod (incompetech.com)<br>Licensed under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a> · <a href="https://commons.wikimedia.org/wiki/File:Gymnopedie_No._1_(ISRC_USUAN1100787).mp3" target="_blank" rel="noopener noreferrer">录音来源</a></p>`);if(!releaseData.music)return;if(!piano){piano=new Audio(releaseData.music);piano.volume=.35;piano.loop=true}$('#pianoToggle').addEventListener('click',async()=>{if(piano.paused){if(soundOn)await soundToggle();try{await piano.play()}catch{toast('浏览器暂时没能播放，请再按一次。')}}else piano.pause();if($('#pianoToggle'))$('#pianoToggle').textContent=piano.paused?'播放钢琴':'暂停钢琴';$('#nightRadio').textContent=piano.paused?'听一点夜里的声音 ♫':'钢琴正在响 · 调整／暂停 ♫'});$('#pianoVolume').addEventListener('input',()=>piano.volume=Number($('#pianoVolume').value)/100)}
$('#nightRadio').addEventListener('click',nightRadio);

const radioShortcut=document.createElement('button');radioShortcut.className='map-button';radioShortcut.textContent='♫';radioShortcut.setAttribute('aria-label','夜间收音机');radioShortcut.addEventListener('click',nightRadio);document.querySelector('.header-tools').prepend(radioShortcut);
