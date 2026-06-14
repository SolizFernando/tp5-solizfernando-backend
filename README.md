# Práctica Backend

Proyecto backend para la práctica de Express + PostgreSQL + Sequelize + documentación.

## Incluye
- API de **Socios**: alta, listar, eliminar, modificar, activos.
- API de **Transacciones**: alta, listar, histórico por email, filtro por idiomas con params.
- API de **Empleados**: alta, listar, uno por id.
- API de **Publicaciones**: alta, listar con empleado, eliminar, modificar, búsqueda combinada por título parcial y vigente.
- Swagger UI.
- Colección de Postman para testear.
- Estructura `controllers / models / routes`.
- `express`, `cors`, `sequelize`, `pg`, `pg-hstore`.
- `sequelize.sync({ force: false })`.
- Relación `belongsTo` para publicar con empleado.
- Base64 para imagen asociada.
- Swagger para documentación.

## Instalación
1. Crear la base `proyectodb` en PostgreSQL.
2. Editar credenciales en `config/database.js`.
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Correr:
   ```bash
   npm run dev
   ```

## Swagger
- Generar documentación:
  ```bash
  npm run swagger
  ```
- Abrir Swagger UI con `swagger-ui-express` en `index.js`:
  ```js
  const swaggerUi = require('swagger-ui-express');
  const swaggerFile = require('./swagger_output.json');
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));
  ```

## Endpoints principales

### Socios
- `POST /api/socios`
- `GET /api/socios`
- `GET /api/socios/activos`
- `PUT /api/socios/:id`
- `DELETE /api/socios/:id`

### Transacciones
- `POST /api/transacciones`
- `GET /api/transacciones`
- `GET /api/transacciones/cliente/:email`
- `GET /api/transacciones/:origen/:destino`

### Empleados
- `POST /api/empleados`
- `GET /api/empleados`
- `GET /api/empleados/:id`

### Publicaciones
- `POST /api/publicaciones`
- `GET /api/publicaciones`
- `GET /api/publicaciones/buscar?titulo=aviso&vigente=true`
- `PUT /api/publicaciones/:id`
- `DELETE /api/publicaciones/:id`

## Payloads de ejemplo
### Publicación
```json
{
  "titulo": "Nuevo aviso",
  "contenido": "Contenido",
  "imagenAsociada": "data:image/png;base64,...",
  "fechaPublicacion": "2026-06-12",
  "vigente": true,
  "empleadoId": 1
}
```

### Socio
```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "foto": "https://...",
  "dni": "12345678",
  "numeroSocio": 1,
  "activo": true
}
```

### Transacción
```json
{
  "idiomaOrigen": "es",
  "textoOrigen": "Hola",
  "idiomaDestino": "en",
  "textoDestino": "Hello",
  "emailCliente": "cliente@mail.com"
}
```
