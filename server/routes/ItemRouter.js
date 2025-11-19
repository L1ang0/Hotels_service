const express = require('express');
const router = express.Router();
const requireRole = require('../utils/requireRole');
const itemController = require('../controllers/ItemController');

router.post('/', requireRole("ADMIN"), itemController.create);
router.get('/', itemController.readAll);
router.get('/:id', itemController.readById);
router.put('/', requireRole("ADMIN"), itemController.update);
router.delete('/:id', requireRole("ADMIN"), itemController.delete);


module.exports = router;