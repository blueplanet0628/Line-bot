// controllers/storeController.js
const Store = require('../model/store');

module.exports = {
    fetchStores: async (req, res) => {
        try {
            const userId = req.user.id;
            if (!userId) {
                return res.status(400).json({ error: 'User ID is required' });
            }
            const userStores = await Store.find({userId: userId});

            if (!userStores) {
                return res.json({ stores: []})
            }

            return res.json({ stores: userStores})

        } catch (error) {
            console.error("Error in /getStores", error);
            res.status(500).json({message: "Server error"});
        }
    },
    createStore: async (req, res) => {
        try {
            const { 
                name, 
                address, 
                phone, 
                userId, 
                businessType, 
                googleBusinessId, 
                lineBotId,
                workingDays,
                specialDays,
                restDays,
                holidayAsRestDay
            } = req.body;
            
            const store = new Store({ 
                name, 
                address, 
                phone, 
                userId,
                businessType,
                googleBusinessId,
                lineBotId,
                workingDays,
                specialDays,
                restDays,
                holidayAsRestDay
            });
            
            const savedStore = await store.save();
            res.status(201).json(savedStore);
        } catch (error) {
            console.error("Error creating store:", error);
            res.status(400).json({ error: error.message });
        }
    },
    updateStore: async (req, res) => {
        try {
            console.log("Updating store with ID:", req.body);
            const { id } = req.params;
            const update = req.body;
            const store = await Store.findByIdAndUpdate(id, update, { new: true });
            
            if (!store) {
                return res.status(404).json({ error: "Store not found" });
            }
            
            res.status(200).json(store);
        } catch (error) {
            console.error("Error updating store:", error);
            res.status(400).json({error: error.message});
        }
    },
    deleteStore: async (req, res) => {
        try {
            const { id } = req.params;
            const deletedStore = await Store.findByIdAndDelete(id);
            
            if (!deletedStore) {
                return res.status(404).json({ error: "Store not found" });
            }
            
            res.status(200).json({ message: "Store deleted successfully" });
        } catch (error) {
            console.error("Error deleting store:", error);
            res.status(400).json({error: error.message});
        }
    },
    getStoreDays: async (req, res) => {
        try {
            const storeId = req.query.storeId;
            const store = await Store.findById(storeId);
            
            if (!store) {
                return res.status(404).json({ error: "Store not found" });
            }
            
            return res.json({
                workingDays: store.workingDays,
                specialDays: store.specialDays,
                restDays: store.restDays,
                holidayAsRestDay: store.holidayAsRestDay
            });
        } catch (error) {
            console.error("Error getting store days:", error);
            res.status(400).json({error: error.message});
        }
    }
}
// Additional functions for update, delete, etc.