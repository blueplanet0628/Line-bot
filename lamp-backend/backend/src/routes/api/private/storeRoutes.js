const express = require("express");
const router = express.Router();

const storeController = require("../../../controllers/storeController");

router.get("/fetchStores", storeController.fetchStores);
router.post("/createStore", storeController.createStore);
router.put("/updateStore/:id", storeController.updateStore);
router.delete("/deleteStore/:id", storeController.deleteStore);
router.get("/getStoreDays", storeController.getStoreDays);

module.exports = router;