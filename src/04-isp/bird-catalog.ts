import { Eater, Flyer, Swimmer } from './bird-abilities';

export class Toucan implements Eater, Flyer {

    public eat() {
        console.log('El Tucán está comiendo frutas.');
    }

    public fly() {
        console.log('El Tucán vuela sobre la selva.');
    }

}

export class Hummingbird implements Eater, Flyer {

    public eat() {
        console.log('El Colibrí busca néctar.');
    }

    public fly() {
        console.log('El Colibrí aletea rápidamente.');
    }

}

export class Ostrich implements Eater, Swimmer {

    public eat() {
        console.log('El Avestruz come hierbas.');
    }

    public swim() {
        console.log('El Avestruz puede nadar si es necesario.');
    }

}