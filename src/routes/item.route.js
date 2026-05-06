const express = require('express');
const router = express.Router();
const itemController = require('../controllers/item.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.get('/dashboard', authMiddleware, itemController.renderDashboard);
router.get('/profile', authMiddleware, itemController.profile);
router.get('/history', authMiddleware, itemController.renderHistory);
router.post('/items/add', authMiddleware, itemController.addItem);
router.post('/items/toggle/:id', authMiddleware, itemController.toggleItem);
router.post('/items/delete/:id', authMiddleware, itemController.deleteItem);
router.post('/items/edit/:id', authMiddleware, itemController.editItem);

module.exports = router;