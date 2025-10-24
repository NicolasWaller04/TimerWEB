const $ = id => document.getElementById(id);

let startTs = 0;
let raf = null;
let elapsed = 0;
let running = false;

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
  startTs = performance.now();
  running = false;
  $('start').disabled = false;
  $('stop').disabled = true;
  $('time').textContent = '00:00.000';
}




class RelojContador {
    constructor() {
        this.inicio = 0;
        this.fin = 0;
        this.corriendo = true;
    }

    iniciar() {
        this.inicio = Date.now();
        this.corriendo = true;
    }

    detener() {
        this.fin = Date.now();
        this.corriendo = false;
    }

    obtenerTiempo() {
        const tiempo = this.corriendo ? Date.now() - this.inicio : this.fin - this.inicio;
        return tiempo / 1000.0;
    }
}




const reloj = new RelojContador();
reloj.iniciar();
// ... some time later ...
reloj.detener();
console.log(reloj.obtenerTiempo()); // This will show the elapsed time in seconds
