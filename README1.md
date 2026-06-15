Reflexión para el README

El profesor pregunta:

¿Qué pasaría si mañana decidimos notificar por WhatsApp en lugar de Email?

Puedes responder algo como:

Antes de aplicar SRP, cualquier cambio en el mecanismo de notificación obligaba a modificar la clase ProductBloc, aumentando el riesgo de afectar la gestión del inventario. Después de separar NotificationService, solo es necesario modificar o reemplazar el servicio de notificaciones, manteniendo intacta la lógica de productos. Esto reduce el acoplamiento y facilita la evolución del sistema.