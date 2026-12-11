(function(){function s(){var w=document.documentElement.clientWidth||window.innerWidth,r=document.documentElement.style,sm=Math.min(1.5,w/320);r.setProperty('--sm',sm);r.setProperty('--mw',(w/sm)+'px');var a=document.querySelectorAll('.t-rec.as');for(var i=0;i<a.length;i++){var bw=+a[i].getAttribute('data-bw')||1200;a[i].style.setProperty('--bw',bw+'px');a[i].style.setProperty('--s',Math.min(1,w/bw));}}s();window.addEventListener('resize',s);})();
(function(){
  function load(s){if(!s)return;var d=s.querySelector('[data-bg]');if(d){d.style.backgroundImage="url('"+d.getAttribute('data-bg')+"')";d.removeAttribute('data-bg');}}
  var IO=window.IntersectionObserver;
  function clipStart(v){
    if(v._on)return;v._on=true;
    if(!v._init){v._init=1;var caps=[];try{caps=JSON.parse(v.getAttribute('data-caps'))}catch(e){}
      var cap=v.parentNode.parentNode.querySelector('.dv-cap');
      v.addEventListener('timeupdate',function(){var t=v.currentTime,c=caps[0];for(var k=0;k<caps.length;k++)if(t>=caps[k][0])c=caps[k];if(cap&&c&&cap.textContent!==c[1])cap.textContent=c[1];});
      v.src=v.getAttribute('data-col');}
    var p=v.play();if(p&&p.catch)p.catch(function(){});
  }
  function clipStop(v){if(!v._on)return;v._on=false;try{v.pause()}catch(e){}}

  var all=document.querySelectorAll('.sl');
  for(var k=0;k<all.length;k++)(function(root){
    var cfg={};try{cfg=JSON.parse(root.getAttribute('data-cfg'))}catch(e){}
    var track=root.querySelector('.sl-track'),slides=root.querySelectorAll('.sl-slide'),n=slides.length,i=0,timer=null,seen=false,vis=false;
    var dots=root.querySelectorAll('.sl-dots span');
    var delay=cfg.autoplay>0?Math.max(6,cfg.autoplay)*1000:0;
    var cnt=null;
    if(n>1){cnt=document.createElement('div');cnt.className='sl-count';root.appendChild(cnt);}
    if(cfg.speed==='none'){track.style.transition='none';track.style.webkitTransition='none';}
    function go(j){
      i=(j%n+n)%n;
      if(seen){load(slides[i]);load(slides[(i+1)%n]);}
      var t='translateX('+(-100*i)+'%)';track.style.transform=t;track.style.webkitTransform=t;
      for(var d=0;d<dots.length;d++)dots[d].className=d===i?'on':'';
      if(cnt)cnt.textContent=(i+1)+' / '+n;
      for(var q=0;q<n;q++){var vs=slides[q].querySelectorAll('video[data-col]');for(var v=0;v<vs.length;v++){if(q===i&&seen)clipStart(vs[v]);else clipStop(vs[v]);}}
    }
    function stop(){if(timer){clearInterval(timer);timer=null;}}
    function restart(){stop();if(delay&&n>1&&vis)timer=setInterval(function(){go(i+1)},delay);}
    function show(){vis=true;if(!seen){seen=true;load(slides[i]);load(slides[(i+1)%n]);go(i);}restart();}
    var p=root.querySelector('.sl-prev'),nx=root.querySelector('.sl-next');
    if(p)p.onclick=function(){go(i-1);restart()};
    if(nx)nx.onclick=function(){go(i+1);restart()};
    for(var d=0;d<dots.length;d++)(function(d){dots[d].onclick=function(){go(d);restart()}})(d);
    var x0=null;root.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    root.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(dx<0?i+1:i-1);restart()}x0=null});
    go(0);
    if(IO){
      new IO(function(es){for(var q=0;q<es.length;q++){if(es[q].isIntersecting)show();else{vis=false;stop();}}},{rootMargin:'400px 0px'}).observe(root);
    }else show();
  })(all[k]);
})();

(function(){var vs=document.querySelectorAll('video[data-v]');if(!vs.length)return;var cur=null;
function pick(){var m=(document.documentElement.clientWidth||window.innerWidth)<480?'v':'h';if(m===cur)return;cur=m;
for(var i=0;i<vs.length;i++){var v=vs[i],b=v.getAttribute('data-'+m);v.poster=b+'.jpg';v.src=b+'.mp4';var p=v.play();if(p&&p.catch)p.catch(function(){});}}
pick();window.addEventListener('resize',pick);})();
(function(){var t=new Image();t.onload=t.onerror=function(){if(t.width>0&&t.height>0)return;window.__nowebp=1;
var r=/\.webp\b/g;var a=document.querySelectorAll('[style*=".webp"],[data-bg$=".webp"],img[src$=".webp"],img[data-src$=".webp"]');
for(var i=0;i<a.length;i++){var e=a[i];if(e.getAttribute('style'))e.setAttribute('style',e.getAttribute('style').replace(r,'.png'));
if(e.getAttribute('data-bg'))e.setAttribute('data-bg',e.getAttribute('data-bg').replace(r,'.png'));if(e.tagName==='IMG'){if(e.getAttribute('data-src'))e.setAttribute('data-src',e.getAttribute('data-src').replace(r,'.png'));else e.src=e.src.replace(r,'.png');}}
var s=document.querySelectorAll('style');for(var j=0;j<s.length;j++)if(s[j].textContent.indexOf('.webp')>-1)s[j].textContent=s[j].textContent.replace(r,'.png');};
t.src='data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==';})();
(function(){var im=document.querySelectorAll('img[data-src]');if(!im.length)return;
function ld(i){if(i.getAttribute('data-src')){var u=i.getAttribute('data-src');if(window.__nowebp)u=u.replace(/\.webp$/,'.png');i.src=u;i.removeAttribute('data-src');}}
if(!window.IntersectionObserver){for(var k=0;k<im.length;k++)ld(im[k]);return;}
var io=new IntersectionObserver(function(es){for(var q=0;q<es.length;q++)if(es[q].isIntersecting){var t=es[q].target;io.unobserve(t);ld(t.__img);}},{rootMargin:'800px 0px'});
for(var k=0;k<im.length;k++){var p=im[k].parentNode.parentNode||im[k];p.__img=im[k];io.observe(p);}
setTimeout(function(){for(var k=0;k<im.length;k++)ld(im[k]);},8000);})();

(function(){var h=document.getElementById('rec991912506'),f=document.querySelector('.t471');if(!h||!f)return;f=f.closest('.t-rec')||f;
f.style.position='relative';f.style.zIndex='5';
function fit(){var ab=h.querySelector('.t396__artboard');if(!ab)return;var top=ab.getBoundingClientRect().top,m=0,e=h.querySelectorAll('.tn-elem');
for(var i=0;i<e.length;i++){if(!e[i].offsetParent)continue;var b=e[i].getBoundingClientRect().bottom-top;if(b>m)m=b;}
var fh=f.offsetHeight,gap=window.innerWidth<480?40:30,H=Math.ceil(m+gap+fh);
var p=[ab,h.querySelector('.t396__carrier'),h.querySelector('.t396__filter')];for(var k=0;k<p.length;k++)if(p[k]){p[k].style.setProperty('min-height',H+'px','important');p[k].style.setProperty('height',H+'px','important');}
f.style.marginTop=(-fh)+'px';}
fit();window.addEventListener('load',fit);window.addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);})();
