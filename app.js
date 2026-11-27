(function(){
"use strict";
var $=function(s){return document.querySelector(s)},reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
function safe(f){try{f()}catch(e){console.error(e)}}
var apps=window.APPS||[],track=$("#track");
// ---- cards
safe(function(){
$("#n").textContent=apps.length;
apps.forEach(function(a,i){
 var el=document.createElement("article");el.className="card";el.style.setProperty("--ac",a.color||"#ff4a1c");
 el.innerHTML='<div class="vis"><span class="num"></span><img class="ic" alt=""></div><div class="info"><div class="en"></div><h3></h3><div class="tg"></div><p class="d"></p><div class="tags"></div><div class="meta"><span></span><span></span></div><p class="fb" hidden></p><a class="dl" download><svg><use href="#i-dl"/></svg><span>تحميل التطبيق</span></a><p class="note">لو عندك نسخة قديمة مثبتة، احذفها الأول وبعدين ثبّت الجديدة.</p><p class="note hint">لو التحميل ما بدأ: افتح الموقع من متصفح كروم. لو ظهر تحذير، اختر "تحميل على أي حال" وبعدها افتح الملف واسمح بالتثبيت من هذا المصدر.</p><p class="note go" hidden>جاري التحميل... الملف كبير شوية، استنى لحد ما ينزل.</p></div>';
 el.querySelector(".num").textContent=(i<9?"0":"")+(i+1);
 var im=el.querySelector(".ic");im.src=a.icon;im.alt=a.name;
 el.querySelector(".en").textContent=a.en||"";el.querySelector("h3").textContent=a.name;el.querySelector(".tg").textContent=a.tagline||"";el.querySelector(".d").textContent=a.desc||"";
 (a.features||[]).forEach(function(f){var s=document.createElement("span");s.textContent=f;el.querySelector(".tags").appendChild(s)});
 var m=el.querySelectorAll(".meta span");m[0].textContent=a.platform||"Android";m[1].textContent="الإصدار "+a.version;
 var fb=el.querySelector(".fb");if(a.contact){fb.hidden=false;fb.appendChild(document.createTextNode("للشكاوى والملاحظات: "));var ml=document.createElement("a");ml.href="mailto:"+a.contact;ml.textContent=a.contact;fb.appendChild(ml)}var b=el.querySelector(".dl");b.href=a.file;b.addEventListener("click",function(){var g=el.querySelector(".go");if(g){g.hidden=false;setTimeout(function(){g.hidden=true},12000)}});
 // always serve the latest build: version file is never cached; its version busts the APK cache
 if(a.id)fetch("downloads/"+a.id+".json",{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j)return;m[1].textContent="الإصدار "+j.version;b.href=(j.apk||a.file)+"?v="+encodeURIComponent(j.version)}).catch(function(){});
 el.addEventListener("pointermove",function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty("--mx",x*100+"%");el.style.setProperty("--my",y*100+"%");el.style.setProperty("--rx",((x-.5)*26).toFixed(1));el.style.setProperty("--ry",((y-.5)*-26).toFixed(1))});
 el.addEventListener("pointerleave",function(){el.style.setProperty("--rx",0);el.style.setProperty("--ry",0)});
 track.appendChild(el);
});
if(apps.length<2){$("#hint").style.display="none";track.classList.add("single")}
$("#yr").textContent=new Date().getFullYear();
});
// ---- discourage copying (cannot fully prevent it in a browser)
["contextmenu","copy","cut","dragstart","selectstart"].forEach(function(ev){document.addEventListener(ev,function(e){e.preventDefault()})});
document.addEventListener("keydown",function(e){var k=(e.key||"").toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="c"||k==="x"||k==="a"||k==="u"||k==="s"||k==="p"))e.preventDefault()});
// ---- reveal
safe(function(){
var els=document.querySelectorAll(".rv");
if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
document.documentElement.classList.add("anim");setTimeout(function(){els.forEach(function(e){e.classList.add("in")})},4000);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});
els.forEach(function(e,i){e.style.transitionDelay=(i%3)*80+"ms";io.observe(e)});
});
// ---- manifest words
var words=[];safe(function(){var m=$("#manifest"),t=m.textContent.trim().split(/\s+/);m.textContent="";t.forEach(function(w){var s=document.createElement("span");s.textContent=w+" ";m.appendChild(s);words.push(s)})});
// ---- marquee
var mt=$("#mt"),mx=0,mw=1;safe(function(){var t=["Mohamed Developer","Apps","Design","Android","Free"],h="";for(var k=0;k<2;k++)t.forEach(function(w,i){h+='<span class="'+(i%3==0?"f":i%3==1?"":"s")+'">'+w+' /</span>'});mt.innerHTML=h+h;mw=mt.scrollWidth/2||1});
// ---- cursor
var cur=$("#cur"),dot=$("#curDot"),cx=0,cy=0,tx=0,ty=0,mxp=0,myp=0;
if(fine){addEventListener("pointermove",function(e){tx=e.clientX;ty=e.clientY;mxp=e.clientX/innerWidth-.5;myp=e.clientY/innerHeight-.5;cur.classList.add("on");dot.classList.add("on");dot.style.transform="translate("+tx+"px,"+ty+"px)"},{passive:true});
document.querySelectorAll("a,.btn").forEach(function(a){a.addEventListener("pointerenter",function(){cur.classList.add("big")});a.addEventListener("pointerleave",function(){cur.classList.remove("big")})});
document.querySelectorAll(".mag").forEach(function(b){b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.25)+"px,"+((e.clientY-r.top-r.height/2)*.35)+"px)"});b.addEventListener("pointerleave",function(){b.style.transform=""})})}
else{addEventListener("touchmove",function(e){var t=e.touches[0];if(t){mxp=t.clientX/innerWidth-.5;myp=t.clientY/innerHeight-.5}},{passive:true})}
// ---- hero visual (CSS phone, pointer parallax only)
var stage=$("#orb"),vis=true;
addEventListener("resize",function(){safe(function(){mw=mt.scrollWidth/2||1;layout()})});
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe($("#hero"));
function orb(){stage.style.setProperty("--px",mxp.toFixed(3));stage.style.setProperty("--py",myp.toFixed(3))}
// ---- scroll engine
var pin=$("#pin"),nav=$("#nav"),bar=$("#bar"),giant=$("#giant"),ly=0,vel=0,hasPin=false,maxX=0;
function layout(){hasPin=innerWidth>=900;if(hasPin){maxX=Math.max(0,track.scrollWidth-innerWidth);pin.style.height=(maxX+innerHeight)+"px"}else{pin.style.height="";track.style.transform=""}}
layout();addEventListener("load",layout);
function top(el){return el.getBoundingClientRect().top}
function frame(){
 var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;vel+=((y-ly)-vel)*.2;
 bar.style.transform="scaleX("+(h>0?y/h:0)+")";
 nav.classList.toggle("hide",y>ly&&y>300);ly=y;
 if(vis&&!reduce)orb();
 cx+=(tx-cx)*.15;cy+=(ty-cy)*.15;if(fine)cur.style.transform="translate("+cx+"px,"+cy+"px)";
 mx-=1.1+Math.abs(vel)*.5;if(mx<-mw)mx=0;mt.style.transform="translate3d("+mx+"px,0,0)";
 if(hasPin){var t=-top(pin),p=Math.max(0,Math.min(1,t/(pin.offsetHeight-innerHeight)));track.style.transform="translate3d("+(p*maxX)+"px,0,0)"}
 var mf=$("#manifest").getBoundingClientRect();var pr=(innerHeight*.85-mf.top)/(mf.height+innerHeight*.3);words.forEach(function(w,i){w.classList.toggle("lit",i/words.length<pr)});
 var gt=giant.getBoundingClientRect(),gp=Math.max(0,Math.min(1,(innerHeight-gt.top)/(innerHeight*.9)));giant.style.transform="translate3d("+((.5-gp)*innerWidth*.14)+"px,0,0)";
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
addEventListener("error",function(){document.querySelectorAll(".rv").forEach(function(e){e.classList.add("in")})});
})();

;(function(){try{var u=navigator.userAgent||"";if(/; wv\)|FBAN|FBAV|Instagram|Line\/|Telegram|WhatsApp|GSA\//i.test(u)){var bar=document.createElement("a");bar.className="inapp";bar.textContent="التحميل مش بيشتغل من هنا. اضغط هنا لفتح الموقع في كروم";var h=location.host+location.pathname;bar.href="intent://"+h+"#Intent;scheme=https;package=com.android.chrome;end";document.body.insertBefore(bar,document.body.firstChild)}}catch(e){}})();
