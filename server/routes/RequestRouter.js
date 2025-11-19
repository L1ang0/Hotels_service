const express = require('express');
const router = express.Router();
const attachCurrentUser = require('../utils/attachCurrentUser');
const requireRole = require('../utils/requireRole');
const requestController = require('../controllers/RequestController');

router.post('/', attachCurrentUser, requestController.create);

router.get('/', requireRole("ADMIN"), requestController.readAll);
router.get('/:id', attachCurrentUser, requestController.readById);
router.get('/account/:id', attachCurrentUser, requestController.readByAccountId);

router.delete('/:id', attachCurrentUser, requestController.delete);

module.exports = router;