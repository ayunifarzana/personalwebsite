var SPOTIFY_LINK="https://open.spotify.com/track/4xoY4lZNoTjEuHsSmhgF1G?si=2a187owCRgyiLZ7FKwu2aA&utm_source=copy-link";
var MUSIC_TITLE="now playing: my little playlist";
var MUSIC_NOTE="songs for late nights, long drives and quiet days.";

var ARCHIVES=[
{title:"Event Poster Archive",desc:"A collection of event posters and promotional materials personally designed by me",img:"archive1.jpg",link:"https://canva.link/9r7bkbdjjd79ohi"},
{title:"Certificate of Appreciation",desc:"A collection of certificates of appreciation received for my involvement, contributions, and participation in various events, programmes, and activities throughout my academic journey.",img:"archive4.jpg",link:"https://canva.link/rdpzvdvmwyhmmsq"},
{title:"Project IMD263 (Magazine)",desc:"A magazine created as my final project for IMD263, showcasing my skills in content planning, layout design, visual storytelling, and multimedia publishing.",img:"archive2.jpg",link:"https://online.fliphtml5.com/IMD263_FOODMAGAZINE/IMD263-FOOD-MAGAZINE/"},
{title:"Video Teaser Project IMD361",desc:"A video project created for IMD316 (Multimedia for Information Presentation), showcasing my skills in video editing, storytelling, visual composition, and multimedia production using creative tools.",img:"archive3.jpg",link:"https://youtu.be/xpCcEPg9CNE?si=08Mg4b1Ob8WqoBSD"}];

var GALLERY=[
{title:"Personal",prefix:"personal",captions:["Personal 1","Personal 2","Personal 3","Personal 4","Personal 5"]},
{title:"Family",prefix:"family",captions:["Family 1","Family 2","Family 3","Family 4","Family 5"]},
{title:"Friends",prefix:"friend",captions:["Friend 1","Friend 2","Friend 3","Friend 4","Friend 5","Friend 6","Friend 7","Friend 8"]},
{title:"Events",prefix:"event",captions:["Future Skills Workshop","Fire Drill Kolej SAB","Mental Health : Zero to Hero","Unilove: Write your own plot Vol 1","Mahabbah Ukhuwah","Kesihatan Mental LGBTQ Vol 1","Hi Tea JPK 25/26","Mental Health: Zero to Hero","Unilove: Write your own plot Vol 2","Registration new intake Day -1","Registration new intake Day -2","Ladies Game On","Future Skills Workshop","LGBTQ Vol 2","Malam Jalinan Kasih 2.0","LGBTQ Vol 3","MJKC 2.0","Mahabbah Ukhuwah 2.0"]},
{title:"University Life",prefix:"university",captions:["Supervisory Leadership Course : Sekolah Sains Segamat","Appointment of the college representative committee","Beauty with Brain","Program Citra Kasih","Sport between collage (SUKOL)","Ayuh Belia Negeri Johor","Supervisory Leadership Course : Sekolah Sains Segamat","Trip at Gunung Ledang","MJKC 3.0","Final Exam Semester 2","With Classmate 5B","SUKOL","Trip to National Archives"]}];

var projectTotal=12;
var PROJECT_CAPTIONS=[
"Participated in an <b>audit management process</b> during my internship, assisting with document verification, record checking, and administrative tasks to ensure accurate documentation and proper record management.",
"Served as a <b>presenter for the NextGen Entrepreneurship Programme</b>, delivering information and engaging with the audience throughout the event while gaining experience in public speaking, communication, and event presentation.",
"Served as the <b>Programme Leader for Future Skills Workshop</b>, overseeing the planning, coordination, and execution of the programme while managing the committee, ensuring smooth operations, and developing leadership, teamwork, and event management skills.",
"Served as the <b>Master of Ceremony (MC)</b> for the <i>Special School Prefect Leadership Programme</i> organised by the <i>Rakan Kaunselor Club</i>, managing the event flow and engaging with participants while developing public speaking, communication, and leadership skills.",
"Served as the <b>Multimedia Committee</b> for the <i>Former JPK Hi-Tea &amp; Farewell Programme</i>, responsible for preparing multimedia materials and supporting the event's visual and technical needs to ensure smooth programme execution.",
"Supported the <i>Mental Health Programme Series 1</i> as part of the <b>multimedia team</b>, contributing to the programme’s visual presentation and creative elements while assisting with multimedia preparations throughout the event",
"Assisted as a <b>Technical Audio Committee Member</b> for the <i>Check In Baitullah Programme</i>, supporting audio equipment setup and sound management to ensure clear audio delivery and smooth technical operations throughout the event.",
"Assisted in <b>managing student registration for college-related activities</b>, ensuring a smooth registration process, organizing participant information, and providing support to students throughout the registration session.",
"Contributed to the <b>multimedia and technical team</b>, handling visual materials, technical equipment, and event support to ensure smooth programme delivery and a well-organized event experience.",
"Served as a <b>Discipline Committee Member</b> for <i>UniLove: Write Your Own Plot Series 1</i>, assisting with crowd control, maintaining order, and ensuring participants followed programme guidelines throughout the event.",
"Assisted the <b>Audio Visual team</b> for <i>Mental Health Programme: LGBT Series 2</i>, supporting the technical setup and operation of audio-visual equipment to ensure smooth presentations and programme flow throughout the event.",
"Served as a <b>Registration and Food Committee Member</b> for <i>Sulam: Safe Internet Carnival</i>, the Semester 5 final event, assisting with participant registration, food distribution, and event coordination to ensure a smooth and organized programme."];

var playing=false, galIndex=0;
var PH="data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='800' height='600' fill='#120a14'/><rect x='20' y='20' width='760' height='560' fill='none' stroke='#ff4ecd' stroke-width='3' stroke-dasharray='12'/><text x='400' y='310' fill='#ff4ecd' font-family='Georgia' font-size='38' text-anchor='middle'>Your Photo Here</text></svg>");

document.addEventListener("error",function(e){var i=e.target;if(i.tagName=="IMG"&&!i.dataset.failed){i.dataset.failed="1";i.src=PH;}},true);

function plainText(h){return h.replace(/<[^>]*>/g,"").replace(/&amp;/g,"&").replace(/"/g,"&quot;");}

function showTime(){
  var d=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
  m=["January","February","March","April","May","June","July","August","September","October","November","December"],
  n=new Date(),h=n.getHours(),mi=n.getMinutes();
  if(mi<10)mi="0"+mi;
  document.getElementById("greeting").innerHTML=(h<12?"Good morning":h<18?"Good afternoon":"Good evening")+", I'm";
  document.getElementById("clock").innerHTML=d[n.getDay()]+", "+n.getDate()+" "+m[n.getMonth()]+" "+n.getFullYear()+" | "+h+":"+mi;
}

function buildGallery(){
  var c="",i;
  for(i=0;i<GALLERY.length;i++)c+='<button class="chip'+(i==galIndex?' on':'')+'" onclick="setGallery('+i+')">'+GALLERY[i].title.toUpperCase()+'</button>';
  document.getElementById("galChips").innerHTML=c;
  var g=GALLERY[galIndex],h='<div class="gal-grid">',n,t;
  for(n=1;n<=g.captions.length;n++){
    t=g.captions[n-1];
    h+='<div class="gal-item"><img src="'+g.prefix+n+'.jpg" alt="'+t+'" loading="lazy" onclick="openBox(this)"><span>'+t+'</span></div>';
  }
  document.getElementById("galleryBody").innerHTML=h+'</div>';
}
function setGallery(i){galIndex=i;buildGallery();animate(document.getElementById("gallery"));}

function buildProjects(){
  var h="",n,t;
  for(n=1;n<=projectTotal;n++){
    t=PROJECT_CAPTIONS[n-1]||("project"+n);
    h+='<div class="card photo-card"><div class="imgbox"><img src="project'+n+'.jpg" alt="'+plainText(t)+'" onclick="openBox(this)"></div><div class="cap"><p>'+t+'</p></div></div>';
  }
  document.getElementById("projGrid").innerHTML=h;
}

function buildArchives(){
  var h="",i,a,num,title,ext;
  for(i=0;i<ARCHIVES.length;i++){
    a=ARCHIVES[i];num=(i+1<10?"0":"")+(i+1);title=a.title;
    if(a.link){ext=a.link.charAt(0)!="#";title='<a href="'+a.link+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+a.title+'<span class="a-arrow">&#8599;</span></a>';}
    h+='<article class="a-row"><span class="a-num">'+num+'</span><div><h3 class="a-title">'+title+'</h3><p class="a-desc">'+a.desc+'</p></div><div class="a-thumb"><img src="'+a.img+'" alt="'+a.title+'" loading="lazy" onclick="openBox(this)"></div></article>';
  }
  document.getElementById("archiveList").innerHTML=h;
}

function buildMusic(){
  var url=SPOTIFY_LINK.split("?")[0].replace(/open\.spotify\.com\/(intl-[a-z-]+\/)?(embed\/)?/,"open.spotify.com/embed/");
  document.getElementById("spotifyFrame").src=url;
  document.getElementById("musicTitle").textContent=MUSIC_TITLE;
  document.getElementById("musicNote").textContent=MUSIC_NOTE;
}

function buildFloaters(){
  var h="",i,s;
  for(i=0;i<45;i++){s=2+Math.random()*5;h+='<span class="fl" style="left:'+Math.random()*100+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+(12+Math.random()*20)+'s;animation-delay:-'+Math.random()*30+'s"></span>';}
  document.getElementById("floaters").innerHTML=h;
}

function openBox(img){document.getElementById("lbImg").src=img.src;document.getElementById("lbCap").textContent=img.alt;document.getElementById("lightbox").style.display="flex";}
function closeBox(){document.getElementById("lightbox").style.display="none";}
function toast(t){var d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:4000;padding:12px 22px;border-radius:999px;background:#ff4ecd;color:#1a0614;font:600 14px sans-serif;box-shadow:0 0 24px #ff1fa9;max-width:90vw;text-align:center";document.body.appendChild(d);setTimeout(function(){d.remove();},5000);}
function setMusicIcon(on){playing=on;document.getElementById("musicBtn").innerHTML=on?"&#128266;":"&#128263;";}
function playMusic(){
  var a=document.getElementById("bgm"),p;
  a.volume=1;a.muted=false;
  p=a.play();
  setMusicIcon(true);
  if(p&&p.catch)p.catch(function(e){
    setMusicIcon(false);
    if(e&&e.name=="NotAllowedError"){
      toast("Tekan di mana-mana atau butang speaker untuk buka muzik.");
      document.addEventListener("click",function once(){document.removeEventListener("click",once);if(!playing)playMusic();});
    }else toast("Fail muzik tak jumpa atau tak boleh dimainkan. Semak nama fail lesungpipi.mp3.");
  });
}
function pauseMusic(){document.getElementById("bgm").pause();playing=false;document.getElementById("musicBtn").innerHTML="&#128263;";}
function toggleMusic(){playing?pauseMusic():playMusic();}
function enterSite(){document.getElementById("welcome").style.display="none";document.body.style.overflow="auto";playMusic();}
function keyPress(e){
  if(e.key=="Escape")closeBox();
  if(document.getElementById("videos").classList.contains("on")){if(e.key=="ArrowRight")moveVideo(1);if(e.key=="ArrowLeft")moveVideo(-1);}
  if(e.key=="Enter"&&document.getElementById("welcome").style.display!="none")enterSite();
}
function toggleMenu(){document.getElementById("menu").classList.toggle("open");}

function buildExp(){
  var cards=document.querySelectorAll(".exp"),t="",i;
  for(i=0;i<cards.length;i++)t+='<button onclick="setExp('+i+')"><b>'+cards[i].dataset.n+'</b>'+cards[i].dataset.short+'</button>';
  document.getElementById("expTabs").innerHTML=t;setExp(0);
}
function setExp(n){
  var cards=document.querySelectorAll(".exp"),b=document.querySelectorAll("#expTabs button"),i;
  for(i=0;i<cards.length;i++){cards[i].classList.toggle("on",i==n);b[i].classList.toggle("on",i==n);}
  cards[n].classList.remove("rv");void cards[n].offsetWidth;cards[n].style.animationDelay="0ms";cards[n].classList.add("rv");
}

var VIDEOS=[
{src:"intro.mp4",title:"Highschool memories",tag:"School days",desc:"A little look back at the friends, classrooms and moments from my highschool years.",meta:"Highschool | Memories"},
{src:"video2.mp4",title:"Memories to keep",tag:"Keepsakes",desc:"Small moments I never want to forget, put together into one video.",meta:"Personal | Memories"},
{src:"video3.mp4",title:"JPKC dump",tag:"JPKC",desc:"Behind the scenes, events and good times with the JPKC family.",meta:"JPKC | Events"},
{src:"video4.mp4",title:"Events Recap",tag:"New",desc:"Another story from my journey. Events that have a lot of memories to keep",meta:"JPKC| Events"},
{src:"video5.mp4",title:"University buddy",tag:"New",desc:"Diploma Era",meta:"Uni | Memories"}];

var vCur=0,bgmWasOn=false,vVisible=false;

function buildVideos(){
  var h="",d="",i,v;
  for(i=0;i<VIDEOS.length;i++){
    v=VIDEOS[i];
    h+='<div class="vcard" onclick="goVideo('+i+')"><button class="vexp" onclick="event.stopPropagation();expandVideo()">&#10530; Expand</button>'+
    '<video preload="metadata" playsinline loop><source src="'+v.src+'" type="video/mp4"></video>'+
    '<div class="vinfo"><div class="vrow"><h3>'+v.title+'</h3><span>'+v.tag+'</span></div><p>'+v.desc+'</p><small>'+v.meta+'</small></div></div>';
    d+='<button onclick="goVideo('+i+')" aria-label="Video '+(i+1)+'"></button>';
  }
  document.getElementById("vFlow").innerHTML=h;
  document.getElementById("vDots").innerHTML=d;
  var vs=document.querySelectorAll(".vcard video"),k;
  for(k=0;k<vs.length;k++){
    vs[k].addEventListener("play",function(){if(playing){bgmWasOn=true;pauseMusic();}});
    vs[k].addEventListener("pause",resumeAfterVideo);
  }
  new IntersectionObserver(function(en){vVisible=en[0].isIntersecting;vVisible?playActive():pauseVideos();},{threshold:.55}).observe(document.getElementById("vFlow"));
  setVideo(0);
}
function resumeAfterVideo(){
  setTimeout(function(){
    var vs=document.querySelectorAll(".vcard video"),k,on=false;
    for(k=0;k<vs.length;k++)if(!vs[k].paused)on=true;
    if(!on&&bgmWasOn){bgmWasOn=false;playMusic();}
  },200);
}
function pauseVideos(){var vs=document.querySelectorAll(".vcard video"),k;for(k=0;k<vs.length;k++)vs[k].pause();}
function playActive(){
  var v=document.querySelectorAll(".vcard video")[vCur],p;
  if(!v)return;
  p=v.play();
  if(p&&p.catch)p.catch(function(){v.muted=true;v.play().catch(function(){});});
}
function setVideo(n){
  var cs=document.querySelectorAll(".vcard"),ds=document.querySelectorAll("#vDots button"),i,o,vd;
  vCur=Math.max(0,Math.min(VIDEOS.length-1,n));
  for(i=0;i<cs.length;i++){
    o=i-vCur;cs[i].setAttribute("data-o",Math.abs(o)>2?(o<0?"-3":"3"):o);
    vd=cs[i].querySelector("video");vd.controls=(o==0);
    if(o!=0)vd.pause();
    ds[i].classList.toggle("on",o==0);
  }
  document.getElementById("vNum").textContent="0"+(vCur+1);
  document.getElementById("vName").textContent=VIDEOS[vCur].title;
  document.getElementById("vSub").textContent=VIDEOS[vCur].tag+" | "+(vCur+1)+" of "+VIDEOS.length;
  if(vVisible)playActive();
}
function goVideo(i){setVideo(i);}
function moveVideo(d){setVideo(vCur+d);}
function expandVideo(){var v=document.querySelectorAll(".vcard video")[vCur];if(v.requestFullscreen)v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();}
function animate(page){
  var els=page.querySelectorAll(".st,.kicker,.sub,.card,.t-item,.a-row,.gal-item,.chip,.media,.marq,.stat,.hello,.hero-left h1,.hero-photo"),i;
  for(i=0;i<els.length;i++){els[i].classList.remove("rv");void els[i].offsetWidth;els[i].style.animationDelay=Math.min(i*55,700)+"ms";els[i].classList.add("rv");}
}

/* one section at a time: show the page that matches the clicked menu title */
function showPage(){
  var id=(location.hash||"#home").slice(1),pages=document.querySelectorAll(".page"),links=document.querySelectorAll("#menu a"),found=document.getElementById(id),i;
  if(!found||found.className.indexOf("page")<0)id="home";
  for(i=0;i<pages.length;i++)pages[i].classList.toggle("on",pages[i].id==id);
  for(i=0;i<links.length;i++)links[i].classList.toggle("active",links[i].getAttribute("href")=="#"+id);
  document.getElementById("menu").classList.remove("open");
  window.scrollTo(0,0);
  animate(document.getElementById(id));
}

function startPage(){
  var src=document.querySelector("#bgm source");
  if(src)src.addEventListener("error",function(){toast("Fail muzik tak jumpa: "+src.getAttribute("src"));});

  buildGallery();buildProjects();buildArchives();buildMusic();buildFloaters();buildExp();buildVideos();showTime();
  document.getElementById("year").innerHTML=new Date().getFullYear();
  window.addEventListener("hashchange",showPage);
  showPage();
}