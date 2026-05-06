const Item = require('../models/item.model');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../mongoDB.json');

const readDB = () => JSON.parse(fs.readFileSync(dbPath, 'utf8'));
const writeDB = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');

class ItemService {
    
    async getAllItems() {
        if (global.useMongoDB) {
            return await Item.find();
        } else {
            const db = readDB();
            return db.items || [];
        }
    }

    
    async createItem(itemData) {
        if (global.useMongoDB) {
            const newItem = new Item(itemData);
            return await newItem.save();
        } else {
            const db = readDB();
            const newItem = {
                id: Date.now().toString(),
                name: itemData.name,
                category: itemData.category || 'Cá nhân',
                image: itemData.image || '',
                checked: false
            };
            db.items.push(newItem);
            writeDB(db);
            return newItem;
        }
    }

    
    async togglePacked(itemId) {
        if (global.useMongoDB) {
            const item = await Item.findById(itemId);
            if (item) {
                item.checked = !item.checked;
                return await item.save();
            }
            return null;
        } else {
            const db = readDB();
            const item = db.items.find(i => i.id === itemId);
            if (item) {
                item.checked = !item.checked;
                writeDB(db);
                return item;
            }
            return null;
        }
    }

    async deleteItem(itemId) {
        if (global.useMongoDB) {
            return await Item.findByIdAndDelete(itemId);
        } else {
            const db = readDB();
            db.items = db.items.filter(item => item.id !== itemId);
            writeDB(db);
            return true;
        }
    }

    async editItem(itemId, itemData) {
        if (global.useMongoDB) {
            return await Item.findByIdAndUpdate(itemId, itemData, { new: true });
        } else {
            const db = readDB();
            const item = db.items.find(i => i.id === itemId);
            if (item) {
                item.name = itemData.name || item.name;
                item.category = itemData.category || item.category;
                item.image = itemData.image || item.image;
                writeDB(db);
                return item;
            }
            return null;
        }
    }
}

module.exports = new ItemService();