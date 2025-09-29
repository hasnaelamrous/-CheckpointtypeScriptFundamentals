interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log(`The ${this.year} ${this.make} ${this.model} is starting.`);
    }
}


const myCar = new Car("Toyota", "Corolla", 2020);
myCar.start(); // Affiche : The 2020 Toyota Corolla is starting.

export { Car };