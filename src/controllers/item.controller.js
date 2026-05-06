const itemService = require('../services/item.service');
const authService = require('../services/auth.service');

const itemController = {
    
    renderDashboard: async (req, res) => {
        try {
            const category = req.query.category || 'all';
            let items = await itemService.getAllItems();
            
            if (category !== 'all') {
                items = items.filter(item => item.category === category);
            }
            
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 2;
            const startIndex = (page - 1) * limit;
            const endIndex = page * limit;
            const paginatedItems = items.slice(startIndex, endIndex);
            const totalItems = items.length;
            const totalPages = Math.ceil(totalItems / limit);
            
            res.render('dashboard', { items: paginatedItems, currentPage: page, totalPages, limit, category });
        } catch (error) {
            res.status(500).send('Lỗi server');
        }
    },

    renderHistory: async (req, res) => {
        try {
            const items = await itemService.getAllItems();
            res.render('history', { items });
        } catch (error) {
            res.status(500).send('Lỗi server');
        }
    },

    profile: async (req, res) => {
        try {
            const userId = req.user && req.user._id;
            const user = await authService.getUserById(userId);
            const items = await itemService.getAllItems();
            const totalItems = items.length;
            const packedItems = items.filter(item => item.checked).length;
            const unpackedItems = totalItems - packedItems;

            res.render('profile', {
                user,
                totalItems,
                packedItems,
                unpackedItems
            });
        } catch (error) {
            res.status(500).send('Lỗi server');
        }
    },

    addItem: async (req, res) => {
        try {
            const { name, category, image } = req.body;
            await itemService.createItem({ name, category, image });
            res.redirect('/dashboard');
        } catch (error) {
            res.status(400).send('Dữ liệu không hợp lệ');
        }
    },

    toggleItem: async (req, res) => {
        try {
            const itemId = req.params.id;
            await itemService.togglePacked(itemId);
            res.redirect('/dashboard');
        } catch (error) {
            res.status(500).send('Lỗi server');
        }
    },

    deleteItem: async (req, res) => {
        try {
            const itemId = req.params.id;
            await itemService.deleteItem(itemId);
            res.redirect('/dashboard');
        } catch (error) {
            res.status(500).send('Lỗi server');
        }
    },

    editItem: async (req, res) => {
        try {
            const itemId = req.params.id;
            const { name, category, image } = req.body;
            await itemService.editItem(itemId, { name, category, image });
            res.redirect('/dashboard');
        } catch (error) {
            res.status(400).send('Dữ liệu không hợp lệ');
        }
    }
};

module.exports = itemController;