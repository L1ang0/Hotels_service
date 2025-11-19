const express = require('express');
const router = express.Router();
const attachCurrentUser = require('../utils/attachCurrentUser');
const requireRole = require('../utils/requireRole');
const orderController = require('../controllers/OrderController');

router.post('/:id', requireRole("ADMIN"), orderController.create);

router.get('/', requireRole("ADMIN"), orderController.readAll);
router.get('/:id', attachCurrentUser, orderController.readById);
router.get('/account/:id', attachCurrentUser, orderController.readByAccountId);

router.put('/', attachCurrentUser, orderController.update);

module.exports = router;