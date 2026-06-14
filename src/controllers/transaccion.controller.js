const Transaccion = require('../models/transaccion.model');

const transaccionCtrl = {};

transaccionCtrl.createTransaccion = async (req, res) => {
  /*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Dar de alta una transacción'
    #swagger.consumes = ['application/json']
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos de la transacción a crear',
      required: true,
      schema: { $ref: '#/definitions/Transaccion' }
    }
    #swagger.responses[201] = {
      description: 'Transacción creada',
      schema: { $ref: '#/definitions/Transaccion' }
    }
  */
  try {
    const transaccion = await Transaccion.create(req.body);
    return res.status(201).json(transaccion);
  } catch (error) {
    return res.status(400).json({ message: 'Error al crear transacción', error: error.message });
  }
};

transaccionCtrl.getTransacciones = async (req, res) => {
  /*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Recuperar todas las transacciones'
    #swagger.responses[200] = {
      description: 'Lista de transacciones',
      schema: [{ $ref: '#/definitions/Transaccion' }]
    }
  */
  try {
    const transacciones = await Transaccion.findAll();
    return res.json(transacciones);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener transacciones', error: error.message });
  }
};

transaccionCtrl.getTransaccionesCliente = async (req, res) => {
  /*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Recuperar histórico de transacciones de un cliente por email'
    #swagger.parameters['email'] = {
      in: 'path',
      description: 'Email del cliente',
      required: true,
      type: 'string'
    }
    #swagger.responses[200] = {
      description: 'Transacciones del cliente',
      schema: [{ $ref: '#/definitions/Transaccion' }]
    }
  */
  try {
    const { email } = req.params;
    const transacciones = await Transaccion.findAll({ where: { emailCliente: email } });
    return res.json(transacciones);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener transacciones del cliente', error: error.message });
  }
};

transaccionCtrl.getTransaccionesPorIdiomas = async (req, res) => {
  /*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Recuperar transacciones por idioma origen y destino'
    #swagger.parameters['origen'] = {
      in: 'path',
      description: 'Idioma de origen',
      required: true,
      type: 'string'
    }
    #swagger.parameters['destino'] = {
      in: 'path',
      description: 'Idioma de destino',
      required: true,
      type: 'string'
    }
    #swagger.responses[200] = {
      description: 'Transacciones por idiomas',
      schema: [{ $ref: '#/definitions/Transaccion' }]
    }
  */
  try {
    const { origen, destino } = req.params;
    const transacciones = await Transaccion.findAll({
      where: { idiomaOrigen: origen, idiomaDestino: destino }
    });
    return res.json(transacciones);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener transacciones por idiomas', error: error.message });
  }
};

module.exports = transaccionCtrl;
