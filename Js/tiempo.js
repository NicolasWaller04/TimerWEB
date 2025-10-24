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
