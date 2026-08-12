
const page = Number(document.body.dataset.page || 1);
const total = 7;

document.querySelectorAll(".dot").forEach((d,i)=>{
  if(i+1 < page) d.classList.add("done");
  if(i+1 === page) d.classList.add("active");
});
const pageNo=document.querySelector(".page-no");
if(pageNo) pageNo.textContent=`${page} / ${total}`;

function toast(msg){
  let t=document.querySelector(".toast");
  if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
  t.textContent=msg;t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2200);
}

document.querySelectorAll("[data-next]").forEach(btn=>{
  btn.addEventListener("click",()=>location.href=btn.dataset.next);
});
document.querySelectorAll("[data-prev]").forEach(btn=>{
  btn.addEventListener("click",()=>location.href=btn.dataset.prev);
});

const reset=document.querySelector("#resetExperience");
if(reset) reset.addEventListener("click",()=>{
  localStorage.clear(); toast("Experience reset");
  setTimeout(()=>location.href="index.html",500);
});

const fullscreen=document.querySelector("#fullscreen");
if(fullscreen) fullscreen.addEventListener("click",async()=>{
  try{
    if(!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  }catch(e){toast("Fullscreen is not available")}
});

const tempSlider=document.querySelector("#tempSlider");
if(tempSlider){
  const tempOut=document.querySelector("#tempOut");
  const ice=document.querySelector("#iceBlock");
  const fill=document.querySelector("#thermoFill");
  const effect=document.querySelector("#meltEffect");
  function update(){
    const v=Number(tempSlider.value);
    tempOut.textContent=`${v}°C`;
    const melt=Math.max(0,Math.min(100,(v+2)*8));
    ice.style.transform=`scaleY(${1-melt/450})`;
    ice.style.transformOrigin="bottom";
    effect.style.height=`${20+melt*.7}%`;
    fill.style.height=`${20+melt*.7}%`;
    document.querySelector("#meltPercent").textContent=Math.round(melt)+"%";
    document.querySelector("#seaLevel").textContent=(melt*.028).toFixed(1)+" mm";
  }
  tempSlider.addEventListener("input",update); update();
}

const currentSlider=document.querySelector("#currentSlider");
if(currentSlider){
  currentSlider.addEventListener("input",()=>{
    const v=Number(currentSlider.value);
    document.querySelector("#currentSpeed").textContent=v+"%";
    document.querySelectorAll(".current").forEach(c=>c.style.animationDuration=Math.max(.7,4-v/20)+"s");
    document.querySelector("#conveyorStatus").textContent=v<45?"Slowing":"Active";
  });
}

const scenarioCards=document.querySelectorAll(".scenario");
scenarioCards.forEach(card=>card.addEventListener("click",()=>{
  scenarioCards.forEach(c=>c.classList.remove("selected"));
  card.classList.add("selected");
  const s=card.dataset.scenario;
  const out=document.querySelector("#scenarioOutput");
  if(out){
    const data={
      low:["+1.5°C","Ice loss: Low","Conveyor: Stable","Adaptation: Manageable"],
      medium:["+2.5°C","Ice loss: Moderate","Conveyor: Slowing","Adaptation: Difficult"],
      high:["+4.0°C","Ice loss: Severe","Conveyor: Strong slowdown","Adaptation: Critical"]
    }[s];
    out.innerHTML=data.map(x=>`<div class="badge">${x}</div>`).join(" ");
  }
}));

document.querySelectorAll(".quiz-option").forEach(btn=>btn.addEventListener("click",()=>{
  const correct=btn.dataset.correct==="true";
  document.querySelectorAll(".quiz-option").forEach(b=>b.disabled=true);
  btn.classList.add(correct?"correct":"wrong");
  const feedback=document.querySelector("#quizFeedback");
  if(feedback) feedback.textContent=correct?"Correct! You completed the feedback-loop challenge.":"Not quite. Think about how melting ice changes ocean salinity and circulation.";
}));

// Animated bubbles for ocean page
const ocean=document.querySelector(".ocean");
if(ocean){
  for(let i=0;i<18;i++){
    const b=document.createElement("span");b.className="bubble";
    const s=4+Math.random()*14;
    b.style.width=b.style.height=s+"px";
    b.style.left=Math.random()*95+"%";
    b.style.bottom="-20px";
    b.style.animationDelay=Math.random()*6+"s";
    ocean.appendChild(b);
  }
}


// Ambient cursor glow + scanline for desktop museum presentation.
(function(){
  const glow=document.createElement("div");
  glow.className="cursor-glow";
  document.body.appendChild(glow);
  const scan=document.createElement("div");
  scan.className="scanline";
  document.body.appendChild(scan);
  window.addEventListener("pointermove",e=>{
    glow.style.left=e.clientX+"px";
    glow.style.top=e.clientY+"px";
  });
})();

// Add a compact keyboard/touch-friendly progress shortcut.
document.addEventListener("keydown",e=>{
  if(e.key==="ArrowRight"){
    const next=document.querySelector('.nav a[href*="page"], .nav a[href="index.html"]');
    if(next && !e.ctrlKey && !e.metaKey) next.click();
  }
  if(e.key==="ArrowLeft"){
    const prev=document.querySelector('.nav a[href*="page"], .nav a[href="index.html"]');
    // Previous/next are intentionally left to the visible controls to avoid accidental kiosk navigation.
  }
});
