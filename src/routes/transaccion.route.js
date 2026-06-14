const express = require('express');
const router = express.Router();
const transaccionCtrl = require('../controllers/transaccion.controller');

router.post('/', transaccionCtrl.createTransaccion);
router.get('/', transaccionCtrl.getTransacciones);
router.get('/cliente/:email', transaccionCtrl.getTransaccionesCliente);
router.get('/:origen/:destino', transaccionCtrl.getTransaccionesPorIdiomas);

module.exports = router;
