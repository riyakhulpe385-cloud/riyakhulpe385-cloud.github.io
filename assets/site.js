(function(){
var d=document,root=d.documentElement;
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var bar=d.querySelector(".progress"),head=d.querySelector(".site-head");
function onScroll(){
  var h=root.scrollHeight-innerHeight;
  if(bar)bar.style.transform="scaleX("+(h>0?Math.min(scrollY/h,1):0)+")";
  if(head)head.classList.toggle("scrolled",scrollY>12);
}
addEventListener("scroll",onScroll,{passive:true});onScroll();

/* reveal on scroll */
var groups=[".sec-head",".facts",".case h3",".case .intro",".shot",".callout",".steps li",".gallery figure",".dyk > *",".about-grid > div",".proj",".contact .wrap > *",".reel",".carousel"];
var staggered=["LI","FIGURE"];
var targets=[];
groups.forEach(function(s){d.querySelectorAll(s).forEach(function(el){
  if(el.classList.contains("rv"))return;
  el.classList.add("rv");
  var i=Array.prototype.indexOf.call(el.parentNode.children,el);
  if(staggered.indexOf(el.tagName)>-1||el.classList.contains("proj"))el.style.setProperty("--d",(Math.min(i,5)*0.09)+"s");
  targets.push(el);
});});
if(rm||!("IntersectionObserver" in window)){targets.forEach(function(el){el.classList.add("in")});}
else{
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  targets.forEach(function(el){io.observe(el)});
}

/* count up */
if(!rm&&"IntersectionObserver" in window){
  var co=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;co.unobserve(e.target);
    var el=e.target,n=parseInt(el.dataset.n,10),t0=null;
    (function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1100,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(performance.now());
  })},{threshold:.6});
  d.querySelectorAll(".facts dt").forEach(function(el){var n=parseInt(el.textContent,10);if(n){el.dataset.n=n;el.textContent="0";co.observe(el)}});
}

/* active nav link */
var links=[].slice.call(d.querySelectorAll('.site-head nav a[href^="#"]'));
if(links.length&&"IntersectionObserver" in window){
  var no=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});
  links.forEach(function(a){var s=d.querySelector(a.getAttribute("href"));if(s)no.observe(s)});
}

/* hero pointer parallax */
var hero=d.querySelector(".hero"),col=d.querySelector(".collage");
if(hero&&col&&!rm&&matchMedia("(pointer:fine)").matches){
  hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();col.style.setProperty("--mx",((e.clientX-r.left)/r.width*2-1).toFixed(3));col.style.setProperty("--my",((e.clientY-r.top)/r.height*2-1).toFixed(3))});
  hero.addEventListener("pointerleave",function(){col.style.setProperty("--mx",0);col.style.setProperty("--my",0)});
}

/* drag to scroll */
var dragged=false;
d.querySelectorAll(".reel,.carousel").forEach(function(el){
  var down=false,sx=0,sl=0,moved=false;
  el.querySelectorAll("img").forEach(function(i){i.draggable=false});
  el.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse")return;down=true;moved=false;sx=e.clientX;sl=el.scrollLeft});
  addEventListener("pointermove",function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;el.classList.add("drag")}if(moved)el.scrollLeft=sl-dx});
  addEventListener("pointerup",function(){if(!down)return;down=false;el.classList.remove("drag");if(moved){dragged=true;setTimeout(function(){dragged=false},60)}});
});

/* image preview */
if(typeof HTMLDialogElement==="function"){
  var dlg=d.createElement("dialog");dlg.className="lb";dlg.setAttribute("aria-label","Image preview");
  dlg.innerHTML='<button type="button" aria-label="Close preview">&times;</button><img alt=""><p></p>';
  d.body.appendChild(dlg);
  var big=dlg.querySelector("img"),cap=dlg.querySelector("p");
  function open(el){if(dragged)return;big.src=el.currentSrc||el.src;big.alt=el.alt;cap.textContent=el.alt;dlg.showModal()}
  d.querySelectorAll(".gallery img,.carousel img,.reel img,.shot,.collage img").forEach(function(el){
    el.classList.add("zoomable");el.tabIndex=0;el.setAttribute("role","button");
    el.addEventListener("click",function(){open(el)});
    el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open(el)}});
  });
  dlg.addEventListener("click",function(e){if(e.target===dlg||e.target.tagName==="BUTTON")dlg.close()});
}
})();
