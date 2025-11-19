const express = require('express');
const router = express.Router();
const requireRole = require('../utils/requireRole');
const categoryController = require('../controllers/CategoryController');

router.post('/', requireRole("ADMIN"), categoryController.create);
router.get('/', categoryController.readAll);
router.get('/:id', categoryController.readById);
router.put('/', requireRole("ADMIN"), categoryController.update);
router.delete('/:id', requireRole("ADMIN"), categoryController.delete);


module.exports = router;