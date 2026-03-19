abstract class Animal {
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    comer() {
        console.log(this.nombre + " esta comiendo");
    }

    abstract hacerSonido(): void;
}

class Perro extends Animal {
    hacerSonido(): void {
        console.log("Guau guau");
    }
}

class Gato extends Animal {
    hacerSonido(): void {
        console.log("Mau mau");
    }
}

const perro = new Perro("Rigo");
perro.comer();
perro.hacerSonido();