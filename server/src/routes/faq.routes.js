const { Router } = require('express');
const ctrl = require('../controllers/faq.controller');
const { simpleAuth } = require('../middleware/simpleAuth');

const router = Router();

router.use(simpleAuth);

router.get('/', ctrl.listar);
router.post('/', ctrl.criar);
router.get('/:id', ctrl.obter);
router.put('/:id/status', ctrl.atualizarStatus);

module.exports = router;
