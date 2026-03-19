abstract class Empleado {
    salario: string;

    constructor(salario: string) {
        this.salario = salario;
    }

    abstract CalcularSalario(a?: string): void;
}

class Horas extends Empleado {
    CalcularSalario(horas: string): void {
        let sueldo = parseFloat(this.salario) * parseFloat(horas);
        console.log(sueldo);
    }
}

class Fijo extends Empleado {
    CalcularSalario(): void {
        console.log("El empleado gana: $" + this.salario);
    }
}

class Comision extends Empleado {
    CalcularSalario(porcentaje: string): void {
        let sueldo = parseFloat(this.salario) * parseFloat(porcentaje);
        console.log(sueldo);
    }
}

let rand = "200";

let obj1 = new Horas(rand);
let obj2 = new Fijo(rand);
let obj3 = new Comision(rand);

obj1.CalcularSalario("45");
obj2.CalcularSalario();
obj3.CalcularSalario("0.3");