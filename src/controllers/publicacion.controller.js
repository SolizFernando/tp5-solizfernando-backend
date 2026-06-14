const { Op } = require('sequelize');
const Publicacion = require('../models/publicacion.model');
const Empleado = require('../models/empleado.model');

const publicacionCtrl = {};

function normalizarPayload(reqBody) {
  const payload = { ...reqBody };
  if (payload.empleadoId == null && payload.empleado && payload.empleado.id != null) {
    payload.empleadoId = payload.empleado.id;
  }
  delete payload.empleado;
  return payload;
}

publicacionCtrl.createPublicacion = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Dar de alta una publicación'
    #swagger.consumes = ['application/json']
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos de la publicación a crear',
      required: true,
      schema: { $ref: '#/definitions/Publicacion' }
    }
    #swagger.responses[201] = {
      description: 'Publicación creada',
      schema: { $ref: '#/definitions/Publicacion' }
    }
  */
  try {
    const payload = normalizarPayload(req.body);
    const publicacion = await Publicacion.create(payload);
    return res.status(201).json(publicacion);
  } catch (error) {
    return res.status(400).json({ message: 'Error al crear publicación', error: error.message });
  }
};

publicacionCtrl.getPublicaciones = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Recuperar todas las publicaciones con empleado'
    #swagger.responses[200] = {
      description: 'Lista de publicaciones',
      schema: [{ $ref: '#/definitions/Publicacion' }]
    }
  */
  try {
    const publicaciones = await Publicacion.findAll({
      include: [{ model: Empleado, as: 'empleado' }]
    });
    return res.json(publicaciones);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener publicaciones', error: error.message });
  }
};

publicacionCtrl.deletePublicacion = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Eliminar una publicación'
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID de la publicación',
      required: true,
      type: 'integer'
    }
    #swagger.responses[200] = {
      description: 'Publicación eliminada'
    }
  */
  try {
    const { id } = req.params;
    const deleted = await Publicacion.destroy({ where: { id } });
    if (!deleted) {
      return res.status(404).json({ message: 'Publicación no encontrada' });
    }
    return res.json({ message: 'Publicación eliminada' });
  } catch (error) {
    return res.status(500).json({ message: 'Error al eliminar publicación', error: error.message });
  }
};

publicacionCtrl.updatePublicacion = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Modificar una publicación'
    #swagger.consumes = ['application/json']
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID de la publicación',
      required: true,
      type: 'integer'
    }
    #swagger.parameters['body'] = {
      in: 'body',
      description: 'Datos de la publicación a actualizar',
      required: true,
      schema: { $ref: '#/definitions/Publicacion' }
    }
    #swagger.responses[200] = {
      description: 'Publicación actualizada',
      schema: { $ref: '#/definitions/Publicacion' }
    }
  */
  try {
    const { id } = req.params;
    const payload = normalizarPayload(req.body);
    const [updated] = await Publicacion.update(payload, { where: { id } });
    if (!updated) {
      return res.status(404).json({ message: 'Publicación no encontrada' });
    }
    const publicacion = await Publicacion.findByPk(id, {
      include: [{ model: Empleado, as: 'empleado' }]
    });
    return res.json(publicacion);
  } catch (error) {
    return res.status(400).json({ message: 'Error al modificar publicación', error: error.message });
  }
};

publicacionCtrl.buscarPublicaciones = async (req, res) => {
  /*
    #swagger.tags = ['Publicaciones']
    #swagger.summary = 'Buscar publicaciones por título parcial y vigente'
    #swagger.parameters['titulo'] = {
      in: 'query',
      description: 'Texto parcial del título',
      required: false,
      type: 'string'
    }
    #swagger.parameters['vigente'] = {
      in: 'query',
      description: 'Filtrar publicaciones vigentes (true/false)',
      required: false,
      type: 'boolean'
    }
    #swagger.responses[200] = {
      description: 'Resultado de la búsqueda',
      schema: [{ $ref: '#/definitions/Publicacion' }]
    }
  */
  try {
    const { titulo = '', vigente } = req.query;
    const where = {
      titulo: { [Op.iLike]: `%${titulo}%` }
    };

    if (vigente !== undefined) {
      where.vigente = vigente === 'true';
    }

    const publicaciones = await Publicacion.findAll({
      where,
      include: [{ model: Empleado, as: 'empleado' }]
    });
    return res.json(publicaciones);
  } catch (error) {
    return res.status(500).json({ message: 'Error en la búsqueda de publicaciones', error: error.message });
  }
};

module.exports = publicacionCtrl;
