/* ── Theme toggle ────────────────────── */
var root=document.documentElement;
var thBtn=document.getElementById('theme-toggle');
var dark=true;
thBtn.addEventListener('click',function(){
  dark=!dark;
  root.setAttribute('data-theme',dark?'dark':'light');
  thBtn.textContent=dark?'🌙':'☀️';
});

/* ── Typewriter ──────────────────────── */
var phrases=['Desarrollador Backend','Ingeniero Python','Especialista en FastAPI','Creador Remoto','Arquitecto de APIs'];
var ti=0,ci=0,deleting=false;
var typed=document.getElementById('typed-text');
function typeStep(){
  var ph=phrases[ti];
  if(!deleting){
    typed.textContent=ph.slice(0,ci+1);ci++;
    if(ci===ph.length){setTimeout(function(){deleting=true;typeStep();},2200);return;}
    setTimeout(typeStep,60+Math.random()*40);
  }else{
    typed.textContent=ph.slice(0,ci-1);ci--;
    if(ci===0){deleting=false;ti=(ti+1)%phrases.length;setTimeout(typeStep,400);return;}
    setTimeout(typeStep,30);
  }
}
setTimeout(typeStep,1200);

/* ── Counter animation ───────────────── */
function animCount(el){
  var target=parseInt(el.dataset.target);
  if(isNaN(target))return;
  var start=0,dur=1400,step=dur/target;
  var timer=setInterval(function(){
    start++;el.textContent=start;
    if(start>=target)clearInterval(timer);
  },step<16?16:step);
}

/* ── Scroll reveal ───────────────────── */
var revObs=new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(!entry.isIntersecting)return;
    var el=entry.target;
    var sibs=el.parentElement.querySelectorAll('.rv,.rvl,.rvr');
    var idx=0;sibs.forEach(function(s,i){if(s===el)idx=i;});
    setTimeout(function(){
      el.classList.add('in');
      el.querySelectorAll('[data-target]').forEach(animCount);
    },idx*90);
    revObs.unobserve(el);
  });
},{threshold:0.08,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.rv,.rvl,.rvr').forEach(function(el){revObs.observe(el);});

/* ── Progress bar ────────────────────── */
var prog=document.getElementById('scroll-prog');
window.addEventListener('scroll',function(){
  var s=document.documentElement.scrollTop;
  var h=document.documentElement.scrollHeight-window.innerHeight;
  prog.style.width=(s/h*100)+'%';
},{passive:true});

/* ── Nav ─────────────────────────────── */
var nav=document.getElementById('nav');
var navAs=document.querySelectorAll('.nav-links a');
var sects=document.querySelectorAll('section[id]');
window.addEventListener('scroll',function(){
  var sy=window.scrollY;
  nav.classList.toggle('scrolled',sy>60);
  document.getElementById('btt').classList.toggle('on',sy>400);
  var cur='';
  sects.forEach(function(s){if(sy>=s.offsetTop-90)cur=s.id;});
  navAs.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+cur);});
},{passive:true});

/* ── Hamburger ───────────────────────── */
var ham=document.getElementById('hamburger');
var mob=document.getElementById('mob-nav');
var mo=false;
ham.addEventListener('click',function(){
  mo=!mo;ham.classList.toggle('open',mo);
  mob.style.display=mo?'flex':'none';
  requestAnimationFrame(function(){mob.classList.toggle('open',mo);});
});
mob.querySelectorAll('a').forEach(function(a){
  a.addEventListener('click',function(){
    mo=false;ham.classList.remove('open');mob.classList.remove('open');
    setTimeout(function(){mob.style.display='none';},300);
  });
});

/* ── Cursor blob ─────────────────────── */
var blob=document.getElementById('cursor-blob');
if(window.innerWidth>900){
  document.addEventListener('mousemove',function(e){
    blob.style.left=e.clientX+'px';blob.style.top=e.clientY+'px';
  },{passive:true});
}else{blob.style.display='none';}

/* ── Skill cards: 3D tilt + glow ─────── */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cards=document.querySelectorAll('.sk-card');
  cards.forEach(function(card){
    var raf=null;
    function onMove(e){
      if(window.innerWidth<900) return;
      var r=card.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width;
      var y=(e.clientY-r.top)/r.height;
      var ry=(x-0.5)*10;
      var rx=(0.5-y)*10;
      if(raf) cancelAnimationFrame(raf);
      raf=requestAnimationFrame(function(){
        card.style.setProperty('--mx',(x*100)+'%');
        card.style.setProperty('--my',(y*100)+'%');
        card.style.setProperty('--rx',rx.toFixed(2)+'deg');
        card.style.setProperty('--ry',ry.toFixed(2)+'deg');
      });
    }
    function onLeave(){
      if(raf) cancelAnimationFrame(raf);
      card.style.setProperty('--rx','0deg');
      card.style.setProperty('--ry','0deg');
      card.style.setProperty('--mx','50%');
      card.style.setProperty('--my','50%');
    }
    card.addEventListener('mousemove',onMove,{passive:true});
    card.addEventListener('mouseleave',onLeave);
  });
})();

/* ── Back to top ─────────────────────── */
document.getElementById('btt').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});

/* ── Form focus ──────────────────────── */
document.querySelectorAll('.fi,.fta').forEach(function(inp){
  var fg=inp.closest('.fg');
  inp.addEventListener('focus',function(){fg.classList.add('foc');});
  inp.addEventListener('blur',function(){
    fg.classList.remove('foc');
    if(inp.value)vf(fg.id,inp.value);
  });
});

/* ── Char counter ────────────────────── */
var fmsg=document.getElementById('f-msg');
var cc=document.getElementById('charc');
if(fmsg)fmsg.addEventListener('input',function(){
  cc.textContent=this.value.length+' / 500';
  cc.style.color=this.value.length>450?'#f87171':'var(--txt3)';
});

/* ── Validation ──────────────────────── */
var rx=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function vf(id,val){
  var fg=document.getElementById(id);
  var bad=false;
  if(id==='fg-email')bad=!rx.test(val);
  else if(id==='fg-msg')bad=val.trim().length<20;
  else bad=!val.trim();
  fg.classList.toggle('err',bad&&!!val);
  fg.classList.toggle('ok',!bad&&!!val);
  return !bad||!val;
}
function vallAll(){
  var ok=true;
  [['fg-name','f-name'],['fg-email','f-email'],['fg-subject','f-subject'],['fg-msg','f-msg']]
  .forEach(function(p){
    var val=document.getElementById(p[1]).value;
    var fg=document.getElementById(p[0]);
    var bad=false;
    if(p[0]==='fg-email')bad=!rx.test(val);
    else if(p[0]==='fg-msg')bad=val.trim().length<20;
    else bad=!val.trim();
    fg.classList.toggle('err',bad);fg.classList.toggle('ok',!bad);
    if(bad)ok=false;
  });
  return ok;
}

/* ── Form submit (Formspree JSON) ────── */
var form=document.getElementById('contact-form');
var bs=document.getElementById('bsend');
var tok=document.getElementById('tok');
var terr=document.getElementById('terr');

if(form)form.addEventListener('submit',function(e){
  e.preventDefault();
  tok.classList.remove('show');terr.classList.remove('show');
  if(!vallAll())return;
  bs.classList.add('ld');bs.disabled=true;
  fetch('https://formspree.io/f/mnjyjddp',{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({
      name:document.getElementById('f-name').value.trim(),
      email:document.getElementById('f-email').value.trim(),
      subject:document.getElementById('f-subject').value.trim(),
      message:document.getElementById('f-msg').value.trim()
    })
  }).then(function(r){
    bs.classList.remove('ld');bs.disabled=false;
    if(r.ok){
      tok.classList.add('show');
      form.reset();
      ['fg-name','fg-email','fg-subject','fg-msg'].forEach(function(id){
        var g=document.getElementById(id);g.classList.remove('ok','err');
      });
      if(cc)cc.textContent='0 / 500';
    }else{terr.classList.add('show');}
  }).catch(function(){bs.classList.remove('ld');bs.disabled=false;terr.classList.add('show');});
});

/* ── PARTICLES CANVAS ────────────────── */
(function(){
  var canvas=document.getElementById('particles-canvas');
  if(!canvas)return;
  var ctx=canvas.getContext('2d');
  var W,H,particles=[];
  var DARK=document.documentElement.getAttribute('data-theme')==='dark';

  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
  resize();
  window.addEventListener('resize',resize,{passive:true});

  function Particle(){
    this.reset=function(){
      this.x=Math.random()*W;
      this.y=Math.random()*H;
      this.r=Math.random()*1.5+.3;
      this.vx=(Math.random()-.5)*.25;
      this.vy=(Math.random()-.5)*.25;
      this.life=Math.random();
      this.maxLife=Math.random()*.015+.004;
      this.growing=Math.random()<.5;
    };
    this.reset();
  }

  for(var i=0;i<90;i++){var p=new Particle();p.life=Math.random();particles.push(p);}

  function draw(){
    ctx.clearRect(0,0,W,H);
    var isDark=document.documentElement.getAttribute('data-theme')==='dark';
    particles.forEach(function(p){
      if(p.growing)p.life+=p.maxLife;else p.life-=p.maxLife;
      if(p.life>=1)p.growing=false;
      if(p.life<=0){p.reset();p.life=0;p.growing=true;return;}
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0)p.x=W;if(p.x>W)p.x=0;
      if(p.y<0)p.y=H;if(p.y>H)p.y=0;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      var alpha=p.life*( isDark?.6:.3);
      ctx.fillStyle=isDark
        ?'rgba(0,245,192,'+alpha+')'
        :'rgba(0,168,126,'+alpha+')';
      ctx.fill();
    });

    /* draw connecting lines */
    for(var i=0;i<particles.length;i++){
      for(var j=i+1;j<particles.length;j++){
        var dx=particles[i].x-particles[j].x;
        var dy=particles[i].y-particles[j].y;
        var dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<120){
          var a=(1-dist/120)*(isDark?.08:.04);
          ctx.beginPath();
          ctx.strokeStyle=isDark?'rgba(0,245,192,'+a+')':'rgba(0,168,126,'+a+')';
          ctx.lineWidth=.5;
          ctx.moveTo(particles[i].x,particles[i].y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

function switchSk(index) {
    // Tabs
    document.querySelectorAll('.sk-tab').forEach(tab => {
        tab.classList.remove('act');
    });

    document.querySelector(`.sk-tab[data-sk="${index}"]`)
        .classList.add('act');

    // Panels
    document.querySelectorAll('.sk-pane').forEach(pane => {
        pane.classList.remove('act');
    });

    document.getElementById(`sk-${index}`)
        .classList.add('act');
}
/* ── Counter ── */
function animN(el){
  var t=parseInt(el.dataset.count);if(isNaN(t))return;
  var s=0,d=1200,step=Math.max(16,d/t);
  var tm=setInterval(function(){s++;el.textContent=s;if(s>=t)clearInterval(tm);},step);
}

/* ── Reveal ── */
var obs=new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(!entry.isIntersecting)return;
    var el=entry.target;
    var sibs=el.parentElement.querySelectorAll('.rv,.rl,.rr');
    var idx=0;sibs.forEach(function(s,i){if(s===el)idx=i;});
    setTimeout(function(){
      el.classList.add('in');
      el.querySelectorAll('[data-count]').forEach(animN);
    },idx*80);
    obs.unobserve(el);
  });
},{threshold:0.08,rootMargin:'0px 0px -28px 0px'});
document.querySelectorAll('.rv,.rl,.rr').forEach(function(el){obs.observe(el);});

/* ── Back to top ── */
document.getElementById('btt').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});

/* ── Skill tabs ── */
window.switchSk=function(i){
  document.querySelectorAll('.sk-tab').forEach(function(t){t.classList.remove('act');});
  document.querySelectorAll('.sk-pane').forEach(function(p){p.classList.remove('act');});
  document.querySelector('[data-sk="'+i+'"]').classList.add('act');
  var pane=document.getElementById('sk-'+i);
  pane.classList.add('act');
  /* re-trigger bars */
  pane.querySelectorAll('.sk-bar-fill').forEach(function(b){
    b.style.transform='scaleX(0)';
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){var wv=b.style.getPropertyValue('--w')||b.getAttribute('style').match(/--w:([0-9.]+)/)?.[1]||'1';b.style.transform='scaleX('+wv+')';});
    });
  });
};


/* ═══════════════════════════════════════════════════════
   PROJECT SHOWCASE — ANIMATIONS & INTERACTIONS
   ═══════════════════════════════════════════════════════ */
(function(){

  /* ── Spotlight cursor tracking ── */
  document.querySelectorAll('.hero-vis').forEach(function(vis){
    var spot=vis.querySelector('.spotlight');
    if(!spot)return;
    vis.addEventListener('mousemove',function(e){
      var rect=vis.getBoundingClientRect();
      var x=((e.clientX-rect.left)/rect.width)*100;
      var y=((e.clientY-rect.top)/rect.height)*100;
      spot.style.setProperty('--mx',x+'%');
      spot.style.setProperty('--my',y+'%');
    });
  });

  /* ── Staggered reveal on scroll ── */
  var cards=document.querySelectorAll('.hero-proj');
  if(cards.length){
    var bObs=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(!entry.isIntersecting)return;
        var card=entry.target;
        var vis=card.querySelector('.hero-vis-content');
        var data=card.querySelector('.hero-data');
        if(!vis)return;

        /* Name */
        var name=vis.querySelector('.hero-name');
        if(name){name.style.opacity='0';name.style.transform='translateY(20px)';name.style.transition='opacity .6s ease .1s,transform .6s ease .1s';requestAnimationFrame(function(){name.style.opacity='1';name.style.transform='translateY(0)'});}

        /* Badges: staggered */
        var badges=vis.querySelectorAll('.hero-badge');
        badges.forEach(function(b,i){
          b.style.opacity='0';b.style.transform='translateY(10px) scale(.9)';
          b.style.transition='opacity .35s ease '+(0.35+i*0.05)+'s,transform .35s ease '+(0.35+i*0.05)+'s';
          requestAnimationFrame(function(){b.style.opacity='1';b.style.transform='translateY(0) scale(1)'});
        });

        /* CTA */
        var ctas=vis.querySelectorAll('.hero-cta a');
        ctas.forEach(function(c,i){
          c.style.opacity='0';c.style.transform='translateY(8px)';
          c.style.transition='opacity .4s ease '+(0.55+i*0.07)+'s,transform .4s ease '+(0.55+i*0.07)+'s';
          requestAnimationFrame(function(){c.style.opacity='1';c.style.transform='translateY(0)'});
        });

        /* Feature cards */
        if(data){
          var hdcards=data.querySelectorAll('.hd-card');
          hdcards.forEach(function(hc,i){
            hc.style.opacity='0';hc.style.transform='translateY(12px) scale(.95)';
            hc.style.transition='opacity .4s ease '+(0.2+i*0.08)+'s,transform .4s ease '+(0.2+i*0.08)+'s';
            requestAnimationFrame(function(){hc.style.opacity='1';hc.style.transform='translateY(0) scale(1)'});
          });
        }

        bObs.unobserve(card);
      });
    },{threshold:0.12});
    cards.forEach(function(c){bObs.observe(c);});
  }

  /* ── Badge hover float ── */
  document.querySelectorAll('.hero-badge').forEach(function(badge){
    badge.addEventListener('mouseenter',function(){
      this.style.transition='all .2s cubic-bezier(.4,0,.2,1)';
      this.style.transform='translateY(-3px) scale(1.04)';
    });
    badge.addEventListener('mouseleave',function(){
      this.style.transition='all .3s cubic-bezier(.4,0,.2,1)';
      this.style.transform='';
    });
  });

  /* ── Feature card hover tilt ── */
  document.querySelectorAll('.hd-card').forEach(function(card){
    card.addEventListener('mousemove',function(e){
      var rect=card.getBoundingClientRect();
      var x=(e.clientX-rect.left-rect.width/2)/rect.width;
      var y=(e.clientY-rect.top-rect.height/2)/rect.height;
      card.style.transform='perspective(500px) rotateX('+(-y*6)+'deg) rotateY('+(x*6)+'deg) scale(1.02)';
    });
    card.addEventListener('mouseleave',function(){
      card.style.transform='';
    });
  });

})();
