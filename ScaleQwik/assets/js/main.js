/* ScaleQwik Shared Scripts (extracted from ScaleQwik_Preview_V18.html + Navigation) */

(()=>{const hero=document.querySelector('.sq-masthead');if(!hero)return;const canvas=hero.querySelector('.hero-dots');if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)');let w,h,dots=[],pointer=null,frame=0,visible=true;function resize(){w=hero.clientWidth;h=hero.clientHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);dots=[];const step=w<600?29:32;for(let y=step/2;y<h;y+=step)for(let x=step/2;x<w;x+=step)dots.push({x,y,phase:Math.random()*6.28});draw(0)}function draw(t){ctx.clearRect(0,0,w,h);for(const p of dots){let x=p.x,y=p.y;const edge=.35+.65*Math.min(1,Math.abs(x-w/2)/(w*.45));let dark=document.documentElement.dataset.theme==="dark",a=(dark?.43:.29)*edge,r=1.65;if(!reduced.matches){y+=Math.sin(t*.0012+p.phase)*2.3;a+=.065*Math.sin(t*.0015+p.phase);if(pointer){const dx=x-pointer.x,dy=y-pointer.y,dist=Math.hypot(dx,dy),f=Math.max(0,1-dist/155);x+=dx/(dist||1)*f*13;y+=dy/(dist||1)*f*13;r+=f*1.6;a+=f*.38;}}ctx.beginPath();ctx.fillStyle=`rgba(${dark?"181,149,255":"108,64,181"},${Math.min(1,Math.max(0,a))})`;ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}}function loop(t){frame=0;if(!visible||reduced.matches)return;draw(t);frame=requestAnimationFrame(loop)}function start(){if(!frame&&visible&&!reduced.matches)frame=requestAnimationFrame(loop)}hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect();pointer={x:e.clientX-b.left,y:e.clientY-b.top}});hero.addEventListener('pointerleave',()=>pointer=null);new ResizeObserver(resize).observe(hero);new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start();else{cancelAnimationFrame(frame);frame=0}}).observe(hero);reduced.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;draw(0);start()});window.addEventListener("sqtheme",()=>draw(0));resize();start()})();

(()=>{const b=document.querySelector('.theme-toggle'),root=document.documentElement;if(!b)return;function update(){const dark=root.dataset.theme==='dark';b.innerHTML=dark?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/></svg>';b.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');b.title=b.getAttribute('aria-label');}b.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('sq-theme',root.dataset.theme)}catch(e){}update();window.dispatchEvent(new Event('sqtheme'))});update()})();

(()=>{const canvas=document.querySelector('.rotating-earth');if(!canvas)return;const globe=canvas.parentElement,ctx=canvas.getContext('2d');if(!ctx)return;
const motion=matchMedia('(prefers-reduced-motion: reduce)'), rad=Math.PI/180;
const shapes=[
[[-168,65],[-145,70],[-125,73],[-100,74],[-78,64],[-56,53],[-65,44],[-80,26],[-96,19],[-87,9],[-104,22],[-117,32],[-131,51],[-151,60]],
[[-82,12],[-61,10],[-47,0],[-34,-8],[-39,-23],[-53,-36],[-67,-55],[-73,-42],[-70,-20]],
[[-74,82],[-25,82],[-18,70],[-45,59],[-62,64]],
[[-10,36],[-10,58],[12,71],[47,70],[75,75],[119,77],[169,64],[179,54],[147,43],[123,38],[107,20],[99,6],[79,9],[65,25],[51,28],[41,40],[23,38],[11,44]],
[[-17,36],[11,37],[32,30],[50,10],[40,-12],[29,-35],[16,-34],[7,-15],[-4,4],[-16,13]],
[[112,-11],[130,-12],[142,-10],[154,-24],[147,-39],[117,-35]],
[[46,-13],[50,-19],[47,-26]],[[130,33],[144,46],[146,38]],[[166,-35],[178,-38],[170,-47]],[[95,5],[120,-8],[141,-8],[140,1],[114,4]]
];
function inside(x,y,poly){let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[c,d]=poly[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes}return yes}
const points=[];for(let lat=-78;lat<=82;lat+=3){const step=3.1/Math.max(.33,Math.cos(lat*rad));for(let lon=-180;lon<180;lon+=step)if(shapes.some(p=>inside(lon,lat,p)))points.push([lon,lat]);}
let size=520,frame=0,visible=true,last=0,elapsed=0;
function resize(){size=globe.clientWidth;const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(size*d);canvas.height=Math.round(size*d);ctx.setTransform(d,0,0,d,0,0);draw();}
function draw(){const dark=document.documentElement.dataset.theme==='dark',r=size*.493,c=size/2,rotation=-35*rad+elapsed/28000*Math.PI*2,tilt=12*rad;
function proj(lon,lat){const l=lon*rad-rotation,p=lat*rad;const x=Math.cos(p)*Math.sin(l),y=Math.sin(p),z=Math.cos(p)*Math.cos(l);return [c+r*x,c-r*(y*Math.cos(tilt)-z*Math.sin(tilt)),y*Math.sin(tilt)+z*Math.cos(tilt)]}
ctx.clearRect(0,0,size,size);
function grid(seq){ctx.beginPath();let prev=false;for(const [lon,lat] of seq){const [x,y,z]=proj(lon,lat);if(z>0){if(prev)ctx.lineTo(x,y);else ctx.moveTo(x,y)}prev=z>0}ctx.stroke()}
ctx.lineWidth=.65;ctx.strokeStyle=dark?'rgba(233,214,255,.19)':'rgba(255,255,255,.40)';
for(let lat=-60;lat<=60;lat+=30)grid(Array.from({length:121},(_,i)=>[-180+i*3,lat]));
for(let lon=-180;lon<180;lon+=30)grid(Array.from({length:61},(_,i)=>[lon,-90+i*3]));
for(const [lon,lat] of points){const [x,y,z]=proj(lon,lat);if(z<=0)continue;ctx.beginPath();ctx.fillStyle=dark?'rgba(237,222,255,'+(.25+.65*z)+')':'rgba(79,43,143,'+(.18+.65*z)+')';ctx.arc(x,y,Math.max(.65,size/290)*(.65+.35*z),0,2*Math.PI);ctx.fill()}
for(const [lon,lat] of [[-74,40],[-118,34],[-98,20],[-46,-23],[0,51],[28,-26],[77,29],[139,35],[151,-34]]){const [x,y,z]=proj(lon,lat);if(z<.08)continue;const pulse=motion.matches?0:Math.sin(elapsed/750+lon)*.5+.5;ctx.beginPath();ctx.arc(x,y,5+pulse*5,0,Math.PI*2);ctx.strokeStyle='rgba(255,255,255,'+(.45-pulse*.25)+')';ctx.lineWidth=1;ctx.stroke();ctx.beginPath();ctx.arc(x,y,2.6,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill()}
}
function tick(t){frame=0;if(!visible||motion.matches)return;elapsed=(elapsed+(last?Math.min(t-last,100):0))%28000;last=t;draw();frame=requestAnimationFrame(tick)}
function stop(){cancelAnimationFrame(frame);frame=0;last=0}
function start(){if(visible&&!motion.matches&&!frame){last=0;frame=requestAnimationFrame(tick)}}
new ResizeObserver(resize).observe(globe);new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start();else stop()}).observe(globe);motion.addEventListener('change',()=>{stop();draw();start()});window.addEventListener('sqtheme',draw);globe.classList.add('globe-ready');resize();start()
})();

(()=>{const word=document.getElementById('sq-type-word');if(!word)return;
const words=['impact.','growth.','reach.','results.'];const motion=matchMedia('(prefers-reduced-motion: reduce)');
let index=0,length=words[0].length,timer=null,phase='erase';
function schedule(ms){clearTimeout(timer);timer=setTimeout(tick,ms)}
function tick(){
 if(motion.matches||document.hidden)return;
 if(phase==='erase'){
  length--;word.textContent=words[index].slice(0,length);
  if(length===0){index=(index+1)%words.length;phase='type';schedule(240)}else schedule(55);
 }else{
  length++;word.textContent=words[index].slice(0,length);
  if(length===words[index].length){phase='erase';schedule(2050)}else schedule(100);
 }
}
function reset(){clearTimeout(timer);index=0;length=words[0].length;phase='erase';word.textContent=words[0];if(!motion.matches&&!document.hidden)schedule(2050)}
motion.addEventListener('change',reset);
document.addEventListener('visibilitychange',()=>{clearTimeout(timer);if(!document.hidden&&!motion.matches)schedule(phase==='erase'?900:170)});
reset();
})();

(()=>{const panel=document.querySelector('.impact-panel');if(!panel)return;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const cards=[...panel.querySelectorAll('.impact-stat')];
const running=new Map();
function info(el){
 const scale=el.dataset.suffix.startsWith('M')?1000000:el.dataset.suffix.startsWith('K')?1000:1;
 return {target:Number(el.dataset.count)*scale,prefix:el.dataset.prefix||'',suffix:el.dataset.suffix.replace(/^[MK]/,''),final:(el.dataset.prefix||'')+Number(el.dataset.count).toLocaleString('en-US')+el.dataset.suffix};
}
function format(n,meta){
 const compact=n>=1000000?(n/1000000).toLocaleString('en-US',{maximumFractionDigits:1})+'M':n>=1000?(n/1000).toLocaleString('en-US',{maximumFractionDigits:1})+'K':n.toLocaleString('en-US');
 return meta.prefix+compact+meta.suffix;
}
function stop(el){const frame=running.get(el);if(frame!==undefined)cancelAnimationFrame(frame);running.delete(el)}
function replay(el,delay=0){
 stop(el);const meta=info(el);
 if(motion.matches){el.textContent=meta.final;return;}
 // Reset this counter before every replay, including repeated hovers.
 el.textContent=format(0,meta);
 const start=performance.now()+delay,duration=1250;
 function tick(now){
  if(motion.matches){el.textContent=meta.final;running.delete(el);return;}
  const p=Math.max(0,Math.min(1,(now-start)/duration));
  el.textContent=p===1?meta.final:format(Math.floor(meta.target*(1-Math.pow(1-p,3))),meta);
  if(p<1)running.set(el,requestAnimationFrame(tick));else running.delete(el);
 }
 running.set(el,requestAnimationFrame(tick));
}
cards.forEach(card=>{
 const el=card.querySelector('.impact-value');
 card.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')replay(el)});
 card.addEventListener('focusin',()=>replay(el));
});
if('IntersectionObserver' in window){
 if(!motion.matches)panel.classList.add('impact-ready');
 let entered=false;
 const observer=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting){entered=false;return;}
  if(entered)return;
  entered=true;panel.classList.add('impact-entered');
  cards.forEach((card,i)=>replay(card.querySelector('.impact-value'),i*75));
 },{threshold:0});
 observer.observe(panel);
}else cards.forEach((card,i)=>replay(card.querySelector('.impact-value'),i*75));
motion.addEventListener('change',()=>{cards.forEach(card=>{const el=card.querySelector('.impact-value');stop(el);el.textContent=info(el).final});panel.classList.add('impact-entered')});
})();

(()=>{const section=document.querySelector('.global-section');if(!section)return;const motion=matchMedia('(prefers-reduced-motion: reduce)'),running=new Map();
const cards=[...section.querySelectorAll('.global-card')];
function animate(card){const number=card.querySelector('[data-global-count]'),ring=card.querySelector('.global-ring');if(!number)return;
const target=Number(number.dataset.globalCount),suffix=number.dataset.suffix||'';cancelAnimationFrame(running.get(card)||0);
function render(n){number.textContent=n.toLocaleString('en-US')+suffix;if(ring)ring.style.setProperty('--ring-progress',n+'%')}
if(motion.matches){render(target);return;}render(0);const start=performance.now();
function frame(t){if(motion.matches){render(target);running.delete(card);return}const p=Math.min(1,Math.max(0,(t-start)/1250));render(Math.floor(target*(1-(1-p)**3)));if(p<1)running.set(card,requestAnimationFrame(frame));else running.delete(card)}
running.set(card,requestAnimationFrame(frame));}
cards.forEach(card=>card.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')animate(card)}));
if('IntersectionObserver' in window){let active=false;section.classList.add('global-paused');new IntersectionObserver(([entry])=>{section.classList.toggle('global-paused',!entry.isIntersecting);if(entry.isIntersecting&&!active){active=true;cards.forEach(animate)}else if(!entry.isIntersecting){active=false}},{threshold:0}).observe(section)}
motion.addEventListener('change',()=>cards.forEach(animate));
})();

(() => {
  const section = document.querySelector('.reel-section');
  if (!section) return;
  const track = section.querySelector('.reel-track');
  const cards = [...track.querySelectorAll('.reel-card')];
  if (!cards.length) return;
  const videos = cards.map(c => c.querySelector('video')).filter(Boolean);
  const counter = section.querySelector('.reel-position');
  const autoBtn = section.querySelector('.reel-auto');
  const prevBtn = section.querySelector('.reel-prev');
  const nextBtn = section.querySelector('.reel-next');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  const ICO_PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5L8 5.5Z"/></svg>';
  const ICO_PAUSE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7V5Zm6 0h4v14h-4V5Z"/></svg>';
  const ICO_MUTE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
  const ICO_UNMUTE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';

  let autoPaused = motion.matches;
  let userActiveVideo = null;
  let hover = false;
  let focused = false;
  let visible = false;
  let scrollTimer = null;
  const inView = new Set();

  function pauseOthers(keepVideo) {
    videos.forEach(v => {
      if (v !== keepVideo && !v.paused) {
        try { v.pause(); } catch (_) {}
      }
    });
  }

  function syncCardUI(card, v) {
    const frame = card.querySelector('.reel-frame');
    const playToggle = card.querySelector('.reel-toggle-play');
    const muteToggle = card.querySelector('.reel-toggle-mute');
    const centerBtn = card.querySelector('.reel-play');
    const isPlaying = !v.paused && !v.ended;

    frame.classList.toggle('is-playing', isPlaying);
    card.classList.toggle('is-active', isPlaying);

    if (playToggle) {
      playToggle.innerHTML = isPlaying ? ICO_PAUSE : ICO_PLAY;
      playToggle.setAttribute('aria-label', isPlaying ? 'Pause video' : 'Play video');
    }
    if (centerBtn) {
      centerBtn.setAttribute('aria-label', isPlaying ? 'Pause video' : ('Play ' + (v.getAttribute('aria-label') || 'video')));
    }
    if (muteToggle) {
      muteToggle.innerHTML = v.muted ? ICO_MUTE : ICO_UNMUTE;
      muteToggle.setAttribute('aria-label', v.muted ? 'Unmute video' : 'Mute video');
      muteToggle.setAttribute('aria-pressed', String(v.muted));
    }
  }

  function playVideo(v, isUserAction = false) {
    if (!v) return;
    const card = v.closest('.reel-card');
    const errBox = card ? card.querySelector('.reel-error') : null;
    if (errBox) errBox.hidden = true;

    if (!v.getAttribute('src') && v.dataset.src) {
      v.setAttribute('src', v.dataset.src);
      v.load();
    }
    pauseOthers(v);
    if (isUserAction) {
      userActiveVideo = v;
      autoPaused = true;
      updateAutoBtn();
    }
    const p = v.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (!v.muted) {
          v.muted = true;
          v.play().catch(() => {});
        }
        if (card) syncCardUI(card, v);
      });
    }
  }

  function toggleVideo(v) {
    if (!v) return;
    if (v.paused || v.ended) {
      playVideo(v, true);
    } else {
      v.pause();
      if (userActiveVideo === v) userActiveVideo = null;
    }
  }

  function maxScroll() {
    return Math.max(0, track.scrollWidth - track.clientWidth);
  }

  function getActiveIndex() {
    const max = maxScroll();
    let index = 0;
    const base = cards[0].offsetLeft;
    if (track.scrollLeft >= max - 3 && max > 0) return cards.length - 1;
    cards.forEach((card, i) => {
      if (Math.abs(card.offsetLeft - base - track.scrollLeft) < Math.abs(cards[index].offsetLeft - base - track.scrollLeft)) {
        index = i;
      }
    });
    return index;
  }

  function status(indexOverride) {
    if (!counter) return;
    const idx = typeof indexOverride === 'number' ? indexOverride : getActiveIndex();
    counter.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(cards.length).padStart(2, '0');
  }

  function pauseOffscreen() {
    videos.forEach(v => {
      if ((!visible || document.hidden || !inView.has(v)) && !v.paused) {
        try { v.pause(); } catch (_) {}
      }
    });
  }

  function updateAutoBtn() {
    if (!autoBtn) return;
    autoBtn.textContent = autoPaused ? 'Play reel' : 'Pause reel';
    autoBtn.setAttribute('aria-pressed', String(autoPaused));
  }

  function go(delta) {
    const total = maxScroll();
    if (!total) {
      const nextIdx = (getActiveIndex() + delta + cards.length) % cards.length;
      status(nextIdx);
      return;
    }
    const step = cards.length > 1 ? Math.max(120, cards[1].offsetLeft - cards[0].offsetLeft) : cards[0].offsetWidth;
    const atEnd = track.scrollLeft >= total - 4;
    const atStart = track.scrollLeft <= 4;
    const target = delta > 0
      ? (atEnd ? 0 : Math.min(total, track.scrollLeft + step))
      : (atStart ? total : Math.max(0, track.scrollLeft - step));
    track.scrollTo({ left: target, behavior: motion.matches ? 'instant' : 'smooth' });
    setTimeout(() => { status(); pauseOffscreen(); }, 350);
    status();
  }

  cards.forEach(card => {
    const frame = card.querySelector('.reel-frame');
    const v = card.querySelector('video');
    const centerBtn = card.querySelector('.reel-play');
    const playToggle = card.querySelector('.reel-toggle-play');
    const muteToggle = card.querySelector('.reel-toggle-mute');
    const fullToggle = card.querySelector('.reel-toggle-full');
    const progress = card.querySelector('.reel-progress');
    const errBox = card.querySelector('.reel-error');
    const retryBtn = card.querySelector('.reel-retry');
    if (!frame || !v) return;

    v.addEventListener('play', () => syncCardUI(card, v));
    v.addEventListener('pause', () => syncCardUI(card, v));
    v.addEventListener('ended', () => syncCardUI(card, v));
    v.addEventListener('volumechange', () => syncCardUI(card, v));
    v.addEventListener('loadeddata', () => {
      if (errBox) errBox.hidden = true;
      syncCardUI(card, v);
    });
    v.addEventListener('timeupdate', () => {
      if (progress && Number.isFinite(v.duration) && v.duration > 0) {
        progress.value = String((v.currentTime / v.duration) * 100);
      }
    });
    v.addEventListener('error', () => {
      if (errBox) errBox.hidden = false;
      syncCardUI(card, v);
    });

    frame.addEventListener('click', e => {
      if (e.target.closest('.reel-ctrl-bar') || e.target.closest('.reel-error') || e.target.closest('.reel-play')) return;
      toggleVideo(v);
    });

    if (centerBtn) {
      centerBtn.addEventListener('click', e => {
        e.stopPropagation();
        playVideo(v, true);
      });
    }

    if (playToggle) {
      playToggle.addEventListener('click', e => {
        e.stopPropagation();
        toggleVideo(v);
      });
    }

    if (muteToggle) {
      muteToggle.addEventListener('click', e => {
        e.stopPropagation();
        v.muted = !v.muted;
        syncCardUI(card, v);
      });
    }

    if (progress) {
      progress.addEventListener('click', e => e.stopPropagation());
      progress.addEventListener('input', e => {
        e.stopPropagation();
        if (Number.isFinite(v.duration) && v.duration > 0) {
          v.currentTime = (parseFloat(progress.value) / 100) * v.duration;
        }
      });
    }

    if (fullToggle) {
      fullToggle.addEventListener('click', e => {
        e.stopPropagation();
        if (document.fullscreenElement === frame || document.fullscreenElement === v) {
          document.exitFullscreen?.();
        } else if (frame.requestFullscreen) {
          frame.requestFullscreen().catch(() => {
            if (typeof v.webkitEnterFullscreen === 'function') v.webkitEnterFullscreen();
          });
        } else if (typeof v.webkitEnterFullscreen === 'function') {
          v.webkitEnterFullscreen();
        }
      });
    }

    if (retryBtn) {
      retryBtn.addEventListener('click', e => {
        e.stopPropagation();
        if (errBox) errBox.hidden = true;
        v.load();
        playVideo(v, true);
      });
    }

    syncCardUI(card, v);
  });

  if (nextBtn) nextBtn.addEventListener('click', () => go(1));
  if (prevBtn) prevBtn.addEventListener('click', () => go(-1));
  if (autoBtn) {
    autoBtn.addEventListener('click', () => {
      autoPaused = !autoPaused;
      if (!autoPaused) {
        userActiveVideo = null;
        const activeVid = videos[getActiveIndex()];
        if (visible && !document.hidden && activeVid) playVideo(activeVid, false);
      } else {
        pauseOffscreen();
      }
      updateAutoBtn();
    });
  }

  section.addEventListener('pointerenter', () => { hover = true; });
  section.addEventListener('pointerleave', () => { hover = false; });
  section.addEventListener('focusin', () => { focused = true; });
  section.addEventListener('focusout', e => { if (!section.contains(e.relatedTarget)) focused = false; });
  track.addEventListener('keydown', e => {
    if (e.target === track && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      go(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => { status(); pauseOffscreen(); }, 90);
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const cardObs = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      pauseOffscreen();
      if (visible && !autoPaused && !userActiveVideo && !document.hidden) {
        const firstVis = videos.find(v => inView.has(v));
        if (firstVis && firstVis.paused) playVideo(firstVis, false);
      }
    }, { root: track, threshold: 0.45 });
    videos.forEach(v => cardObs.observe(v));

    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        pauseOffscreen();
      } else if (!autoPaused && !userActiveVideo && !document.hidden) {
        const firstVis = videos.find(v => inView.has(v)) || videos[0];
        if (firstVis && firstVis.paused) playVideo(firstVis, false);
      }
    }, { threshold: 0.15 }).observe(section);
  } else {
    visible = true;
    videos.forEach(v => inView.add(v));
  }

  motion.addEventListener('change', () => {
    autoPaused = motion.matches;
    updateAutoBtn();
    pauseOffscreen();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseOffscreen();
  });
  setInterval(() => {
    if (visible && !autoPaused && !userActiveVideo && !hover && !focused && !document.hidden) {
      go(1);
    }
  }, 5500);
  window.addEventListener('resize', () => status());

  updateAutoBtn();
  status(0);
})();

(()=>{const section=document.querySelector('.services-section');if(section&&'IntersectionObserver' in window){section.classList.add('services-offscreen');new IntersectionObserver(([e])=>section.classList.toggle('services-offscreen',!e.isIntersecting),{threshold:0}).observe(section)}})();

(()=>{const section=document.querySelector('.voices-section');if(!section)return;
const data=[{"category": "Consumer brands", "initials": "CB", "quote": "A creative brief that felt clear from day one. The right voices, a cohesive story, and a campaign built around our audience.", "role": "Example brand feedback", "tone": "#6C40B5"}, {"category": "E-commerce teams", "initials": "EC", "quote": "Content designed for the way people discover products today, with a clear plan for turning attention into action.", "role": "Example commerce feedback", "tone": "#9A62D7"}, {"category": "Gaming partners", "initials": "GP", "quote": "A creator-first approach that puts the community at the center and gives every piece of content a purpose.", "role": "Example gaming feedback", "tone": "#7755BE"}, {"category": "Lifestyle brands", "initials": "LB", "quote": "A thoughtful balance of creative storytelling, organized approvals, and transparent communication throughout the campaign.", "role": "Example lifestyle feedback", "tone": "#8367C6"}, {"category": "Global businesses", "initials": "GB", "quote": "A coordinated approach to reaching new audiences, with a clear strategy for adapting creative across markets.", "role": "Example global feedback", "tone": "#6F4BA7"}],stage=section.querySelector('.voice-stage'),slots=[...stage.querySelectorAll('.voice-card')],announcement=section.querySelector('.voice-announcement'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let index=0,elapsed=0,last=null,frame=0,manualPause=motion.matches,hover=false,focus=false,visible=false,gesture=null,transitionTimer=null;
const duration=2000;
function fill(card,d){card.style.setProperty('--voice-tone',d.tone);card.querySelector('.voice-avatar').textContent=d.initials;card.querySelector('h3').textContent=d.category;card.querySelector('.voice-top p').textContent=d.role;card.querySelector('.voice-quote').textContent=d.quote}
function render(direction,manual){const n=data.length;[data[(index+n-1)%n],data[index],data[(index+1)%n]].forEach((d,i)=>fill(slots[i],d));stage.style.setProperty('--voice-slide',direction>=0?'18px':'-18px');stage.classList.remove('voice-leaving','voice-moving');void stage.offsetWidth;stage.classList.add('voice-moving');if(manual)announcement.textContent='Example testimonial '+(index+1)+' of '+n+' — '+data[index].category}
function move(dir,manual=true){index=(index+data.length+dir)%data.length;elapsed=0;last=null;clearTimeout(transitionTimer);if(motion.matches){render(dir,manual);return}stage.style.setProperty('--voice-exit',dir>=0?'-13px':'13px');stage.classList.remove('voice-moving','voice-leaving');void stage.offsetWidth;stage.classList.add('voice-leaving');transitionTimer=setTimeout(()=>{transitionTimer=null;render(dir,manual)},160)}
function active(){return visible&&!manualPause&&!hover&&!focus&&!document.hidden}
function tick(t){frame=0;if(!active()){last=null;return}if(last!==null)elapsed+=Math.min(t-last,100);last=t;if(elapsed>=duration){move(1,false);last=t}frame=requestAnimationFrame(tick)}
function sync(){if(active()&&!frame){last=null;frame=requestAnimationFrame(tick)}else if(!active()&&frame){cancelAnimationFrame(frame);frame=0;last=null}}
function update(){sync()}
section.querySelector('.voice-next').addEventListener('click',()=>move(1));section.querySelector('.voice-prev').addEventListener('click',()=>move(-1));
section.addEventListener('pointerenter',()=>{hover=true;sync()});section.addEventListener('pointerleave',()=>{hover=false;sync()});
section.addEventListener('focusin',()=>{focus=true;sync()});section.addEventListener('focusout',e=>{if(!section.contains(e.relatedTarget)){focus=false;sync()}});
stage.addEventListener('pointerdown',e=>{gesture={x:e.clientX,y:e.clientY}});stage.addEventListener('pointercancel',()=>gesture=null);stage.addEventListener('pointerup',e=>{if(!gesture)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1)});
motion.addEventListener('change',()=>{manualPause=motion.matches;update()});document.addEventListener('visibilitychange',sync);
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{threshold:.18}).observe(section);else visible=true;
update();
})();

(() => {
  // Set real ScaleQwik contact details here. WhatsApp number includes country code, digits only.
  const contact = {
    address: "3rd Floor, JMD Regent Arcade, MG Road, Gurugram, Haryana, 122001",
    phone: "",
    email: "shivam@scaleqwik.com",
    whatsapp: "",
    linkedin: "",
    instagram: ""
  };
  window.SCALEQWIK_CONTACT = contact;

  const getAll = k => document.querySelectorAll('[data-contact="' + k + '"]');
  if (contact.address) getAll('address').forEach(el => { el.textContent = contact.address; });
  if (contact.phone) getAll('phone').forEach(el => { el.textContent = contact.phone; el.href = 'tel:' + contact.phone.replace(/[^+0-9]/g, ''); });
  if (contact.email) {
    getAll('email').forEach(el => { el.textContent = contact.email; el.href = 'mailto:' + contact.email; });
    getAll('email-social').forEach(el => { el.href = 'mailto:' + contact.email; el.hidden = false; });
  }
  ['linkedin', 'instagram'].forEach(k => {
    if (/^https:\/\//i.test(contact[k])) {
      getAll(k).forEach(link => {
        link.href = contact[k];
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.hidden = false;
      });
    }
  });

  const button = document.querySelector('.wa-float');
  const panel = document.querySelector('.wa-panel');
  const close = document.querySelector('.wa-close');
  const number = contact.whatsapp.replace(/\D/g, '');
  if (button && panel && close) {
    if (/^\d{7,15}$/.test(number)) {
      getAll('wa-link').forEach(link => {
        link.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent('Hi ScaleQwik, I would like to discuss a campaign.');
        link.hidden = false;
      });
      const unconf = document.querySelector('.wa-unconfigured');
      if (unconf) unconf.hidden = true;
    }
    function show(open, restore = false) {
      panel.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
      if (open) close.focus();
      else if (restore) button.focus();
    }
    button.addEventListener('click', () => {
      const link = document.querySelector('[data-contact="wa-link"]');
      if (link && !link.hidden) {
        window.open(link.href, '_blank', 'noopener,noreferrer');
        return;
      }
      show(panel.hidden);
    });
    close.addEventListener('click', () => show(false, true));
    const fallbackLink = panel.querySelector('.wa-fallback');
    if (fallbackLink) fallbackLink.addEventListener('click', () => show(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) show(false, true); });
    document.addEventListener('pointerdown', e => { if (!panel.hidden && !e.target.closest('.wa-widget')) show(false); });
  }

  const yearEl = document.getElementById('sq-footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

/* --- ScaleQwik Accessible Navbar Dropdowns & Mobile Drawer --- */
(() => {
  const dropdowns = [...document.querySelectorAll('.sq-dd')];
  const isHoverCapable = matchMedia('(hover: hover) and (pointer: fine)');

  function setOpen(dd, open, focusFirst = false) {
    const trigger = dd.querySelector('.sq-dd-trigger');
    const menu = dd.querySelector('.sq-dd-menu');
    if (!trigger || !menu) return;
    if (open) {
      dropdowns.forEach(other => {
        if (other !== dd) setOpen(other, false);
      });
    }
    dd.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    if (open && focusFirst) {
      const first = menu.querySelector('a');
      if (first) first.focus();
    }
  }

  function closeAll(restoreTrigger = false) {
    dropdowns.forEach(dd => {
      const wasOpen = dd.classList.contains('is-open');
      setOpen(dd, false);
      if (wasOpen && restoreTrigger) {
        const trigger = dd.querySelector('.sq-dd-trigger');
        if (trigger) trigger.focus();
      }
    });
  }

  dropdowns.forEach(dd => {
    const trigger = dd.querySelector('.sq-dd-trigger');
    const menu = dd.querySelector('.sq-dd-menu');
    if (!trigger || !menu) return;
    let hoverTimer = null;

    const getItems = () => [...menu.querySelectorAll('a')];

    // Click / tap toggle
    trigger.addEventListener('click', e => {
      if (trigger.tagName === 'A' && trigger.getAttribute('href')) {
        setOpen(dd, false);
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      setOpen(dd, willOpen);
    });

    // Hover open/close for desktop pointers
    dd.addEventListener('pointerenter', () => {
      if (!isHoverCapable.matches) return;
      clearTimeout(hoverTimer);
      setOpen(dd, true);
    });
    dd.addEventListener('pointerleave', () => {
      if (!isHoverCapable.matches) return;
      hoverTimer = setTimeout(() => setOpen(dd, false), 140);
    });

    // Keyboard navigation on trigger
    trigger.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(dd, true, true);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setOpen(dd, true);
        const items = getItems();
        if (items.length) items[items.length - 1].focus();
      } else if (e.key === 'Escape') {
        if (dd.classList.contains('is-open')) {
          e.preventDefault();
          setOpen(dd, false);
          trigger.focus();
        }
      }
    });

    // Keyboard navigation inside menu
    menu.addEventListener('keydown', e => {
      const items = getItems();
      const idx = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (items.length) items[(idx + 1) % items.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (items.length) items[(idx - 1 + items.length) % items.length].focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        if (items.length) items[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        if (items.length) items[items.length - 1].focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(dd, false);
        trigger.focus();
      } else if (e.key === 'Tab') {
        setOpen(dd, false);
      }
    });

    // Close menu when an item link is clicked (especially same-page hash navigation)
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setOpen(dd, false));
    });

    // Close when focus leaves dropdown
    dd.addEventListener('focusout', e => {
      if (!dd.contains(e.relatedTarget)) {
        setOpen(dd, false);
      }
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!e.target.closest('.sq-dd')) closeAll(false);
  });

  // Mobile Drawer
  const mobToggle = document.querySelector('.sq-mob-toggle');
  const mobDrawer = document.querySelector('.sq-mob-drawer');
  const mobBackdrop = document.querySelector('.sq-mob-backdrop');
  const mobClose = document.querySelector('.sq-mob-close');

  function setDrawer(open, restore = false) {
    if (!mobDrawer || !mobBackdrop || !mobToggle) return;
    mobDrawer.classList.toggle('is-open', open);
    mobBackdrop.classList.toggle('is-open', open);
    mobDrawer.setAttribute('aria-hidden', String(!open));
    mobBackdrop.setAttribute('aria-hidden', String(!open));
    mobToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && mobClose) {
      mobClose.focus();
    } else if (!open && restore) {
      mobToggle.focus();
    }
  }

  if (mobToggle && mobDrawer && mobBackdrop) {
    mobToggle.addEventListener('click', () => setDrawer(!mobDrawer.classList.contains('is-open')));
    if (mobClose) mobClose.addEventListener('click', () => setDrawer(false, true));
    mobBackdrop.addEventListener('click', () => setDrawer(false, true));

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobDrawer.classList.contains('is-open')) {
        setDrawer(false, true);
      }
    });

    // Accordion toggles inside mobile drawer
    mobDrawer.querySelectorAll('.sq-mob-acc-btn').forEach(btn => {
      if (btn.tagName === 'A') return;
      btn.addEventListener('click', () => {
        const acc = btn.closest('.sq-mob-acc');
        if (!acc) return;
        const willOpen = !acc.classList.contains('is-open');
        acc.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });

    // Close drawer when navigating via any link inside it
    mobDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setDrawer(false, false));
    });

    // Reset drawer on viewport resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && mobDrawer.classList.contains('is-open')) {
        setDrawer(false, false);
      }
    });
  }

  // Highlight active service/contact dropdown item when URL page, hash, or query changes
  function syncActiveNav() {
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const hash = location.hash;
    const params = new URLSearchParams(location.search);
    const servicePages = [
      'influencer-marketing.html',
      'performance-marketing.html',
      'pr-services.html',
      'hr-payroll-services.html',
      'payroll-services.html',
      'hr-services.html',
      'global-accounting-advisory.html',
      'global-accounting.html',
      'ecommerce.html',
      'customer-services.html'
    ];
    document.querySelectorAll('.sq-dd-item, .sq-mob-sublink').forEach(el => {
      el.classList.remove('sq-nav-active');
      const href = (el.getAttribute('href') || '').toLowerCase();
      if (servicePages.includes(file) && (href === file || (file === 'global-accounting-advisory.html' && href === 'global-accounting.html') || (file === 'global-accounting.html' && href === 'global-accounting-advisory.html') || ((file === 'hr-services.html' || file === 'payroll-services.html') && href === 'hr-payroll-services.html'))) {
        el.classList.add('sq-nav-active');
      } else if (file === 'services.html' && hash && href.endsWith(hash)) {
        el.classList.add('sq-nav-active');
      }
      if (file === 'brands-contact.html' && href === 'brands-contact.html') {
        el.classList.add('sq-nav-active');
      } else if ((file === 'creator-contact.html' || file === 'creator-network.html') && (href === 'creator-contact.html' || href === 'creator-network.html')) {
        el.classList.add('sq-nav-active');
      } else if (file === 'contact.html') {
        const type = params.get('type') || (hash === '#creators' ? 'creators' : 'brands');
        if (type === 'creators' && href.includes('creator')) el.classList.add('sq-nav-active');
        if (type === 'brands' && href.includes('brand')) el.classList.add('sq-nav-active');
      }
    });
  }
  window.addEventListener('hashchange', syncActiveNav);
  syncActiveNav();
})();