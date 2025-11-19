const express = require('express');
const router = express.Router();
const attachCurrentUser = require('../utils/attachCurrentUser');
const commentController = require('../controllers/CommentController');

router.post('/', attachCurrentUser, commentController.create);
router.get('/', commentController.readAll);
router.get('/:id', commentController.readById);
router.get('/item/:id', commentController.readByItemId);
router.put('/', attachCurrentUser, commentController.update);
router.delete('/:id', attachCurrentUser, commentController.delete);


module.exports = router;