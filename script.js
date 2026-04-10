const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

/* RESIZE */
function resize(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

/* MOUSE */
let mouse = {x:-9999, y:-9999};

window.addEventListener("mousemove", e=>{
  mouse.x = e.x;
  mouse.y = e.y;
  interact();
});

window.addEventListener("touchmove", e=>{
  mouse.x = e.touches[0].clientX;
  mouse.y = e.touches[0].clientY;
  interact();
});

/* TEXTO */
const text = document.createElement("div");
text.className = "bigText";
document.body.appendChild(text);

const words = ["EU","TE","AMO"];
let i = 0;
let count = 0;

function interact(){
  count++;

  if(count % 40 === 0 && i < words.length){
    text.innerText = words[i];
    text.style.opacity = 1;

    setTimeout(()=> text.style.opacity = 0, 1200);

    i++;

    if(i === words.length){
      setTimeout(finalText, 1500);
    }
  }
}

function finalText(){
  text.innerText = "EU TE AMO";
  text.style.fontSize = "120px";
  text.style.opacity = 1;

  setTimeout(explode, 2000);
}

/* DESENHAR CORAÇÃO */
function drawHeart(x,y,s){
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.bezierCurveTo(x,y-s,x-s,y-s,x-s,y);
  ctx.bezierCurveTo(x-s,y+s,x,y+s*1.5,x,y+s*2);
  ctx.bezierCurveTo(x,y+s*1.5,x+s,y+s,x+s,y);
  ctx.bezierCurveTo(x+s,y-s,x,y-s,x,y);
  ctx.fill();
}

/* PARTICULAS */
let particles = [];
let raining = false;

/* ANIMAÇÃO */
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  particles.forEach(p=>{
    if(raining) p.vy += 0.2;

    p.x += p.vx;
    p.y += p.vy;

    ctx.fillStyle = "#ff4d6d";
    drawHeart(p.x, p.y, p.size);
  });

  /* CHUVA */
  if(raining && Math.random() < 0.3){
    particles.push({
      x: Math.random() * canvas.width,
      y: -10,
      vx: 0,
      vy: Math.random() * 2 + 2,
      size: Math.random() * 3 + 2
    });
  }

  /* FOGOS */
  if(raining && Math.random() < 0.02){
    fireworkName();
  }

  requestAnimationFrame(animate);
}
animate();

/* EXPLOSÃO INICIAL */
function explode(){
  text.style.opacity = 0;

  for(let i=0;i<300;i++){
    particles.push({
      x: canvas.width/2,
      y: canvas.height/2,
      vx: (Math.random()-0.5)*15,
      vy: (Math.random()-0.5)*15,
      size: Math.random()*3+2
    });
  }

  setTimeout(()=> raining = true, 800);

  setTimeout(()=>{
    document.getElementById("quiz").classList.remove("hidden");
  },1500);
}

/* FOGOS COM NOME */
function fireworkName(){
  const name = "PIETRO";

  let x = Math.random() * canvas.width * 0.6 + canvas.width * 0.2;
  let y = Math.random() * canvas.height * 0.4;

  ctx.fillStyle = "white";
  ctx.font = "40px Arial";
  ctx.fillText(name, x, y);

  for(let i=0;i<40;i++){
    particles.push({
      x: x,
      y: y,
      vx: (Math.random()-0.5)*10,
      vy: (Math.random()-0.5)*10,
      size: Math.random()*3+2
    });
  }
}

/* QUIZ */
const questions = [
  {q:"Você ficaria comigo mesmo eu sendo eu?", a:["Sim ❤️","Não 😢"]},
  {q:"Viveria comigo pra sempre?", a:["Sim 💍","Não 😳"]},
  {q:"Você me ama?", a:["Sim 💖","Não 😈"], fugir:true},
  {q:"O quanto você me ama?", input:true}
];

let q = 0;

function loadQ(){
  const cur = questions[q];

  const qEl = document.getElementById("question");
  const aEl = document.getElementById("answers");

  qEl.innerText = cur.q;
  aEl.innerHTML = "";

  document.getElementById("inputContainer").classList.add("hidden");

  if(cur.input){
    document.getElementById("inputContainer").classList.remove("hidden");
    return;
  }

  cur.a.forEach(ans=>{
    const b = document.createElement("button");
    b.innerText = ans;

    if(cur.fugir && ans.includes("Não")){
      b.onmouseover = ()=> move(b);
      b.ontouchstart = ()=> move(b);
    }

    b.onclick = next;
    aEl.appendChild(b);
  });
}

function move(b){
  b.style.position = "absolute";
  b.style.left = Math.random()*window.innerWidth + "px";
  b.style.top = Math.random()*window.innerHeight + "px";
}

function next(){
  q++;

  if(q < questions.length){
    loadQ();
  } else {
    endFinal();
  }
}

/* FINAL */
function endFinal(){
  document.getElementById("quiz").classList.add("hidden");

  setTimeout(()=>{
    document.getElementById("finalMessage").classList.remove("hidden");
  },1500);
}

loadQ();