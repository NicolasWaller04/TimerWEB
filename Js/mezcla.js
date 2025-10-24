const $ = id => document.getElementById(id);

let startTs = 0;
let raf = null;
let elapsed = 0;
let running = false;





function randomScramble(len=20){
  const faces = ['R','L','U','D','F','B'];
  const suffix = ['','\'','2'];
  let out = [];
  for(let i=0;i<len;i++){
    let move = faces[Math.floor(Math.random()*faces.length)];
    let suf = suffix[Math.floor(Math.random()*suffix.length)];
    // evitar repetir misma cara seguida
    if(i>0 && out[i-1][0] === move){ i--; continue; }
    out.push(move + suf);
  }
  return out.join(' ');
}

function newScramble(){
  $('scramble').textContent = randomScramble(20);
}

document.addEventListener('DOMContentLoaded', () => {
  $('start').addEventListener('click', start);
  $('stop').addEventListener('click', stop);
  $('reset').addEventListener('click', reset);
  $('new-scramble').addEventListener('click', newScramble);

  document.addEventListener('keydown', e => {
    if(e.code === 'Space'){ e.preventDefault(); running ? stop() : start(); }
    if(e.code === 'Enter'){ newScramble(); }
  });

  newScramble();
  update();
});






function format(ms){
  const s = Math.floor(ms/1000);
  const min = Math.floor(s/60);
  const sec = s % 60;
  const milli = ms % 1000;
  return `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}.${String(milli).padStart(3,'0')}`;
}

function update(){
  const now = performance.now();
  const cur = elapsed + (running ? now - startTs : 0);
  $('time').textContent = format(Math.floor(cur));
  raf = requestAnimationFrame(update);
}

function start(){
  if (running) return;
  startTs = performance.now();
  running = true;
  $('start').disabled = true;
  $('stop').disabled = false;
  if (!raf) update();
}

function stop(){
  if (!running) return;
  const now = performance.now();
  elapsed = elapsed + (now - startTs);
  running = false;
  $('start').disabled = false;
  $('stop').disabled = true;
}

function reset(){
  elapsed = 0;
  startTs = 0;
  running = false;
  $('start').disabled = false;
  $('stop').disabled = true;
  $('time').textContent = '00:00.000';
}

// Port de Scramble.java a JS (mismas reglas: 12 movimientos y no repetir misma cara)
function randomScramble(len = 20) {
  const movimientos = ["R", "R'", "L", "L'", "U", "U'", "D", "D'", "F", "F'", "B", "B'"];
  let mezcla = [];
  let ultimo = ' ';

  for (let i = 0; i < len; i++) {
    let movimiento;
    do {
      movimiento = movimientos[Math.floor(Math.random() * movimientos.length)];
    } while (ultimo !== ' ' && movimiento.charAt(0) === ultimo.charAt(0));
    mezcla.push(movimiento);
    ultimo = movimiento;
  }
  return mezcla.join(' ');
}

function newScramble(){
  $('scramble').textContent = randomScramble(20);
}

document.addEventListener('DOMContentLoaded', () => {
  $('start').addEventListener('click', start);
  $('stop').addEventListener('click', stop);
  $('reset').addEventListener('click', reset);
  $('new-scramble').addEventListener('click', newScramble);

  document.addEventListener('keydown', e => {
    if (e.code === 'Space') { e.preventDefault(); running ? stop() : start(); }
    if (e.code === 'Enter') { newScramble(); }
  });

  newScramble();
  update();
});
