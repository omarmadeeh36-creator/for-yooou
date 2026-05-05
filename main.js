// CANVAS
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// LETTERS
const letters = "LOVE01";
const fontSize = 16;
const columns = canvas.width / fontSize;

// DROPS
const drops = [];
for(let i=0;i<columns;i++){
  drops[i] = 1;
}

// DRAW FUNCTION
function draw(){
  ctx.fillStyle = "rgba(0,0,0,0.05)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle = "#ff2e63";
  ctx.font = fontSize + "px monospace";

  for(let i=0;i<drops.length;i++){
    const text = letters[Math.floor(Math.random()*letters.length)];
    ctx.fillText(text, i*fontSize, drops[i]*fontSize);

    if(drops[i]*fontSize > canvas.height && Math.random()>0.95){
      drops[i] = 0;
    }

    drops[i]++;
  }
}

// RUN
setInterval(draw,30);

// SHOW CONTENT AFTER TIME
setTimeout(()=>{
  document.getElementById("matrix").style.display = "none";
  document.getElementById("mainText").style.display = "none";
  document.getElementById("content").style.display = "block";
},4000);