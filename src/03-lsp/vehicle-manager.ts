import { Vehicle } from './vehicle';

export class Tesla implements Vehicle {

    constructor(public model: string) {}

    printDetails(): void {
        console.log('Tesla Model:', this.model, 'Carga eléctrica al 100%');
    }

}

export class Audi implements Vehicle {

    constructor(public model: string) {}

    printDetails(): void {
        console.log('Audi Model:', this.model, 'Tracción Quattro activada');
    }

}

export class Toyota implements Vehicle {

    constructor(public model: string) {}

    printDetails(): void {
        console.log('Toyota Model:', this.model, 'Motor híbrido listo');
    }

}

export class Honda implements Vehicle {

    constructor(public model: string) {}

    printDetails(): void {
        console.log('Honda Model:', this.model, 'VTEC activado');
    }

}

export class Ford implements Vehicle {

    constructor(public model: string) {}

    printDetails(): void {
        console.log('Ford Model:', this.model, 'Built Tough');
    }

}

export class VehicleManager {

    static printVehicleDetails(vehicles: Vehicle[]) {

        vehicles.forEach(vehicle => {
            vehicle.printDetails();
        });

    }

}