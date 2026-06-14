const Empleado = require('../models/empleado.model');

const empleadoCtrl = {};

empleadoCtrl.createEmpleado = async (req, res) => {
  /*
    #swagger.tags = ['Empleados']
    #swagger.summary = 'Dar de alta un empleado'
    #swagger.consumes = ['application/json']
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos del empleado a crear',
      required: true,
      schema: { $ref: '#/definitions/Empleado' }
    }
    #swagger.responses[201] = {
      description: 'Empleado creado',
      schema: { $ref: '#/definitions/Empleado' }
    }
  */
  try {
    const empleado = await Empleado.create(req.body);
    return res.status(201).json(empleado);
  } catch (error) {
    return res.status(400).json({ message: 'Error al crear empleado', error: error.message });
  }
};

empleadoCtrl.getEmpleados = async (req, res) => {
  /*
    #swagger.tags = ['Empleados']
    #swagger.summary = 'Obtener todos los empleados'
    #swagger.responses[200] = {
      description: 'Lista de empleados',
      schema: [{ $ref: '#/definitions/Empleado' }]
    }
  */
  try {
    const empleados = await Empleado.findAll();
    return res.json(empleados);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener empleados', error: error.message });
  }
};

empleadoCtrl.getEmpleado = async (req, res) => {
  /*
    #swagger.tags = ['Empleados']
    #swagger.summary = 'Obtener un empleado'
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID del empleado',
      required: true,
      type: 'integer'
    }
    #swagger.responses[200] = {
      description: 'Empleado encontrado',
      schema: { $ref: '#/definitions/Empleado' }
    }
  */
  try {
    const { id } = req.params;
    const empleado = await Empleado.findByPk(id);
    if (!empleado) {
      return res.status(404).json({ message: 'Empleado no encontrado' });
    }
    return res.json(empleado);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener empleado', error: error.message });
  }
};

module.exports = empleadoCtrl;
