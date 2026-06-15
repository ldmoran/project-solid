# Proyecto Integrador: SOLID & Arquitectura Limpia
# Nombre: David Moran
## SRP - Principio de Responsabilidad Única

### Reflexión

Antes de aplicar SRP, ProductBloc gestionaba tanto el inventario como las notificaciones. Si se decidía cambiar el mecanismo de comunicación de correo electrónico a WhatsApp, era necesario modificar la misma clase encargada de los productos. Después de separar NotificationService, la lógica de productos permanece estable y solo el servicio de notificaciones necesita cambios, reduciendo el acoplamiento.
Esto facilita la evolución del sistema de la reserva, ya que nuevas formas de comunicación con los visitantes pueden incorporarse sin afectar la gestión del inventario de souvenirs.
---

## OCP - Principio Abierto/Cerrado

### Reflexión

Inicialmente, NewsService dependía directamente de Axios. Si surgía una vulnerabilidad o se requería utilizar otra tecnología como Fetch, era necesario modificar los servicios existentes. Con la incorporación de la abstracción HttpClient y el patrón Adaptador, el sistema puede extenderse mediante nuevas implementaciones sin alterar la lógica de negocio.

---

## LSP - Principio de Sustitución de Liskov

### Reflexión

VehicleManager utilizaba instanceof para identificar cada tipo de vehículo. Esto obligaba a modificar la clase al incorporar nuevas alternativas, como un dron de vigilancia. Tras introducir la abstracción Vehicle, cualquier implementación puede sustituirse sin afectar el funcionamiento del gestor.

---

## ISP - Principio de Segregación de Interfaces

### Reflexión

La interfaz Bird obligaba a todas las aves a implementar comportamientos que no les correspondían, generando excepciones innecesarias. Al dividir la interfaz en capacidades específicas, cada especie implementa únicamente las acciones que realmente puede realizar, obteniendo un diseño más coherente y mantenible.

---

## DIP - Principio de Inversión de Dependencias

### Reflexión

PostService dependía directamente de LocalDatabaseService, dificultando la sustitución del proveedor de datos y la realización de pruebas unitarias. Al introducir la abstracción DatabaseService e inyectar la dependencia mediante el constructor, el servicio puede trabajar con implementaciones reales o simuladas sin modificar su código interno.

## Ejecución del proyecto

```bash
npm install
npm run dev
```