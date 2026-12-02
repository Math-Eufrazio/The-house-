const intro=document.querySelector("#intro"),room=document.querySelector("#room");
const play=document.querySelector("#play"),back=document.querySelector("#back"),next=document.querySelector("#next");
const scene=document.querySelector("#scene-image"),caption=document.querySelector("#caption"),roomName=document.querySelector("#room-name");
const scenes=["cenario1.png","cenario2.png","cenario3.png","cenario4.png","cenario5.png","cenario6.png","cenario7.png","cenario8.png"];
const names=["A entrada","O corredor","A sala esquecida","O quarto","O escritório","A biblioteca","O porão","O último cômodo"];
let current=0;
function render(){scene.src=`assets/${scenes[current]}`;roomName.textContent=names[current];caption.textContent="Observe este lugar. Há algo nesta casa que ainda não foi revelado.";back.disabled=current===0;next.textContent=current===scenes.length-1?"RECOMEÇAR":"EXPLORAR";}
play.addEventListener("click",()=>{intro.classList.add("hidden");room.classList.remove("hidden");render();});
back.addEventListener("click",()=>{if(current>0)current--;render();});
next.addEventListener("click",()=>{current=(current+1)%scenes.length;render();});
