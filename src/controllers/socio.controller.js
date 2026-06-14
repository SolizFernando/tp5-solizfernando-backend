const Socio = require('../models/socio.model');

const socioCtrl = {};

socioCtrl.createSocio = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Dar de alta un socio'
    #swagger.consumes = ['application/json']
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos del socio a crear',
      required: true,
      schema: { $ref: '#/definitions/Socio' }
    }
    #swagger.responses[201] = {
      description: 'Socio creado',
      schema: { $ref: '#/definitions/Socio' }
    }
  */
  try {
    const socio = await Socio.create(req.body);
    return res.status(201).json(socio);
  } catch (error) {
    return res.status(400).json({ message: 'Error al crear socio', error: error.message });
  }
};

socioCtrl.getSocios = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Recuperar todos los socios'
    #swagger.responses[200] = {
      description: 'Lista de socios',
      schema: [{ $ref: '#/definitions/Socio' }]
    }
  */
  try {
    const socios = await Socio.findAll();
    return res.json(socios);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener socios', error: error.message });
  }
};

socioCtrl.getSociosActivos = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Recuperar socios activos'
    #swagger.responses[200] = {
      description: 'Lista de socios activos',
      schema: [{ $ref: '#/definitions/Socio' }]
    }
  */
  try {
    const socios = await Socio.findAll({ where: { activo: true } });
    return res.json(socios);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener socios activos', error: error.message });
  }
};

socioCtrl.updateSocio = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Modificar un socio'
    #swagger.consumes = ['application/json']
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID del socio',
      required: true,
      type: 'integer'
    }
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos del socio para actualizar',
      required: true,
      schema: { $ref: '#/definitions/Socio' }
    }
    #swagger.responses[200] = {
      description: 'Socio actualizado',
      schema: { $ref: '#/definitions/Socio' }
    }
  */
  try {
    const { id } = req.params;
    const [updated] = await Socio.update(req.body, { where: { id } });
    if (!updated) {
      return res.status(404).json({ message: 'Socio no encontrado' });
    }
    const socio = await Socio.findByPk(id);
    return res.json(socio);
  } catch (error) {
    return res.status(400).json({ message: 'Error al modificar socio', error: error.message });
  }
};

socioCtrl.deleteSocio = async (req, res) => {
  /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Eliminar un socio'
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID del socio',
      required: true,
      type: 'integer'
    }
    #swagger.responses[200] = {
      description: 'Socio eliminado'
    }
  */
  try {
    const { id } = req.params;
    const deleted = await Socio.destroy({ where: { id } });
    if (!deleted) {
      return res.status(404).json({ message: 'Socio no encontrado' });
    }
    return res.json({ message: 'Socio eliminado' });
  } catch (error) {
    return res.status(500).json({ message: 'Error al eliminar socio', error: error.message });
  }
};

module.exports = socioCtrl;
