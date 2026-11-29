const cards=[{name:"Card 01",description:"Card artwork and details — I will add soon."},{name:"Card 02",description:"Card artwork and details — I will add soon."},{name:"Card 03",description:"Card artwork and details — I will add soon."}];
let current=0;let lastTap=0;let touchStartY=0;
const views=[...document.querySelectorAll(".view")];
function showView(id){views.forEach(v=>v.classList.toggle("active",v.id===id));}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
const list=document.getElementById("card-list");
cards.forEach((card,i)=>{const b=document.createElement("button");b.className="card-item";b.innerHTML='<div class="art-placeholder" style="min-height:130px">ART<br><small>I will add soon</small></div><h3>'+card.name+'</h3>';b.addEventListener("click",()=>{current=i;renderCard();showView("viewer");});list.appendChild(b);});
function renderCard(){const c=cards[current];document.getElementById("card-name").textContent=c.name;document.getElementById("card-desc").textContent=c.description;document.getElementById("card-index").textContent=(current+1)+" / "+cards.length;}
function nextCard(){current=(current+1)%cards.length;renderCard();}
function prevCard(){current=(current-1+cards.length)%cards.length;renderCard();}
document.getElementById("next").addEventListener("click",nextCard);document.getElementById("prev").addEventListener("click",prevCard);
const controls=document.getElementById("controls");
document.getElementById("hide").addEventListener("click",()=>controls.classList.add("hidden"));
const display=document.getElementById("card-display");
display.addEventListener("dblclick",e=>{const rect=display.getBoundingClientRect();if(e.clientX-rect.left<rect.width/2)nextCard();else prevCard();});
display.addEventListener("touchstart",e=>{touchStartY=e.changedTouches[0].clientY;},{passive:true});
display.addEventListener("touchend",e=>{const dy=e.changedTouches[0].clientY-touchStartY;if(dy>55)controls.classList.remove("hidden");else if(dy< -55)controls.classList.add("hidden");},{passive:true});
display.addEventListener("click",()=>{const now=Date.now();if(now-lastTap<320)controls.classList.remove("hidden");lastTap=now;});
renderCard();