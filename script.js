
const dogMessages=[
 "🎆 WOOF! Ini kembang api buat kamu!!",
 "🎄 Hari ini harus bahagia ya!",
 "🐶 Klik hidungku lagi kalau mau hoki!",
 "💸 Semoga saldo kamu ikut meledak rezekinya!",
 "✨ Makasih udah buka surat spesial ini ❤️"
];

let currentIndex=0;

const popup=document.getElementById("popup-dog");
const btnSurat=document.getElementById("btn-surat");
const noseBtn=document.getElementById("nose-btn");
const textBox=document.getElementById("dog-text");
const closeBtn=document.getElementById("close-popup");
const bgMusic=document.getElementById("bg-music");

btnSurat.addEventListener("click",()=>{
  popup.classList.remove("hidden");
  currentIndex=0;
  textBox.innerHTML=dogMessages[currentIndex];
  bgMusic.currentTime=0;
  bgMusic.play().catch(()=>{});
});

noseBtn.addEventListener("click",()=>{
  currentIndex++;
  if(currentIndex>=dogMessages.length) currentIndex=0;
  textBox.innerHTML=dogMessages[currentIndex];
});

closeBtn.addEventListener("click",()=>{
  popup.classList.add("hidden");
  bgMusic.pause();
});

popup.addEventListener("click",(e)=>{
  if(e.target===popup){
    popup.classList.add("hidden");
    bgMusic.pause();
  }
});
