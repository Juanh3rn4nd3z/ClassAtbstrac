abstract class Vehiculo{
    tipo: string;
    constructor( tipo: string){
        this.tipo = tipo

    }

    abstract mover(): void;
}

class Carro extends Vehiculo{
    mover(): void {
        console.log("El carro avanza 100KM/h");
    }
}

class Moto extends Vehiculo{
    mover(): void {
        console.log("La moto se desplaza a 40KM/H")
    }
}


const carrito = new Carro("Toyota");
carrito.mover();