const { Router } = require('express');
const ctrl = require('../controllers/account.controller');
const { simpleAuth } = require('../middleware/simpleAuth');

const router = Router();

router.post('/cadastro', ctrl.cadastro);
router.post('/login', ctrl.login);
router.get('/me', simpleAuth, ctrl.me);
router.put('/me', simpleAuth, ctrl.atualizarMe);

module.exports = router;
