Reflexión para el README

El profesor pregunta:

¿Qué pasaría si mañana decidimos notificar por WhatsApp en lugar de Email?

Puedes responder algo como:

Antes de aplicar SRP, cualquier cambio en el mecanismo de notificación obligaba a modificar la clase ProductBloc, aumentando el riesgo de afectar la gestión del inventario. Después de separar NotificationService, solo es necesario modificar o reemplazar el servicio de notificaciones, manteniendo intacta la lógica de productos. Esto reduce el acoplamiento y facilita la evolución del sistema.


Reflexión 2 para README 

Puedes poner algo como:

Antes de aplicar OCP, los servicios dependían directamente de Axios, por lo que una migración hacia otra librería HTTP requería modificar múltiples clases. Después de introducir la abstracción HttpClient y el patrón Adaptador, el sistema puede extenderse mediante nuevas implementaciones, como FetchAdapter, sin alterar la lógica existente. Esto reduce el impacto ante vulnerabilidades o cambios tecnológicos.

Reflexión 3 para README

Puedes escribir algo como:

Antes de aplicar LSP, VehicleManager dependía de verificaciones mediante instanceof, obligando a modificar su lógica cada vez que se incorporaba un nuevo tipo de vehículo. Después de introducir la abstracción Vehicle, cualquier nueva implementación puede sustituirse sin afectar el comportamiento del gestor. Por ejemplo, la incorporación de un dron requeriría únicamente crear una nueva clase que implemente el contrato existente.

Reflexión 4 para README

Puedes escribir algo como:

Antes de aplicar ISP, las aves dependían de una interfaz demasiado amplia que obligaba a implementar comportamientos inexistentes, generando excepciones en tiempo de ejecución. Después de segregar las interfaces en capacidades específicas, cada especie implementa únicamente las acciones que realmente puede realizar, logrando un diseño más coherente y flexible.


Reflexión 5 para README

Puedes escribir algo como:

Antes de aplicar DIP, PostService dependía directamente de LocalDatabaseService, dificultando la sustitución de proveedores de datos y las pruebas unitarias. Después de introducir la abstracción DatabaseService e inyectar la dependencia mediante el constructor, el servicio puede trabajar con implementaciones reales o simuladas sin necesidad de modificar su código interno.