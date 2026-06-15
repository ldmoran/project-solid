import './style.css'

console.log('SRP implementado');
console.log('OCP implementado');
console.log('LSP implementado');
console.log('ISP implementado');
console.log('DIP implementado');

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <h1>Proyecto Integrador: SOLID & Arquitectura Limpia</h1>
  <p>Reserva Ecológica "Vida Natural"</p>
  <span>Revisar la consola de JavaScript</span>
`