const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Trabajo práctico backend',
    description: 'API REST con Express, Sequelize y PostgreSQL'
  },
  host: 'localhost:3000',
  basePath: '/',
  schemes: ['http'],
  tags: [
    { name: 'Socios' },
    { name: 'Transacciones' },
    { name: 'Empleados' },
    { name: 'Publicaciones' }
  ],
  definitions: {
    Socio: {
      nombre: 'Juan',
      apellido: 'Pérez',
      foto: 'https://...',
      dni: '12345678',
      numeroSocio: 1,
      activo: true
    },
    Transaccion: {
      idiomaOrigen: 'es',
      textoOrigen: 'Hola',
      idiomaDestino: 'en',
      textoDestino: 'Hello',
      emailCliente: 'cliente@mail.com'
    },
    Empleado: {
      apellido: 'Gómez',
      nombre: 'Ana',
      dni: '30111222',
      email: 'ana@empresa.com'
    },
    Publicacion: {
      titulo: 'Nuevo aviso',
      contenido: 'Contenido de la publicación',
      imagenAsociada: 'data:image/png;base64,...',
      fechaPublicacion: '2026-06-12',
      vigente: true,
      empleadoId: 1
    }
  }
};

const outputFile = './swagger_output.json';
const endpointsFiles = ['./index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
  console.log(`Documentación generada en ${outputFile}`);
});
