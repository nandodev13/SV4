let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const progress = document.querySelector(".progress");
const music = document.getElementById("bg-music");

let autoInterval;
const slideDuration = 4000; // 4 segundos por slide

function startExperience(){
  document.querySelector(".start-screen").style.display="none";
  music.play();
  startAutoMode();
}

function startAutoMode(){
  updateProgress();
  autoInterval = setInterval(()=>{
    nextSlide();
  }, slideDuration);
}

function nextSlide(){
  slides[currentSlide].classList.remove("active");
  currentSlide++;

  if(currentSlide >= slides.length){
    clearInterval(autoInterval);
    return;
  }

  slides[currentSlide].classList.add("active");
  updateProgress();
}

function updateProgress(){
  const percent = ((currentSlide+1)/slides.length)*100;
  progress.style.width = percent+"%";
}

/* CONTADOR */
const startDate = new Date("2023-02-14");

function updateCounter(){
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff/(1000*60*60*24));
  const hours = Math.floor(diff/(1000*60*60))%24;

  document.getElementById("counter").innerText =
  days+" días ❤️ "+hours+" horas";
}

setInterval(updateCounter,1000);
updateCounter();

/* CORAZONES */
const hearts = document.querySelector(".hearts");

function createHeart(){
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText="❤️";
  heart.style.left=Math.random()*100+"vw";
  heart.style.fontSize=(Math.random()*20+10)+"px";
  heart.style.animationDuration=(Math.random()*5+5)+"s";
  hearts.appendChild(heart);
  setTimeout(()=>heart.remove(),8000);
}

setInterval(createHeart,300);


/* ESCANER */
function startScan(){
  const result = document.getElementById("scanResult");
  result.innerText="Analizando compatibilidad...";
  
  setTimeout(()=>{
    result.innerText="Compatibilidad: 100% 💖 Destinados para siempre";
  },3000);
}

/* BOTON QUE ESCAPA */
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("touchstart", moveButton);
noBtn.addEventListener("mouseover", moveButton);

function moveButton(){
  noBtn.style.position="absolute";
  noBtn.style.top=Math.random()*80+"%";
  noBtn.style.left=Math.random()*80+"%";
}

/* BOTON SI */
document.getElementById("yesBtn").addEventListener("click", ()=>{
  alert("Sabía que dirías que sí 😍❤️");
});
