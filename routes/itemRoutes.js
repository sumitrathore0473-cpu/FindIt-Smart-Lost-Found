
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem
} = require("../controllers/itemController");

// Get all items
router.get("/", getAllItems);

// Get single item
router.get("/:id", getItemById);

// Create item with optional image
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  createItem
);

// Update own item with optional image
router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  updateItem
);

// Delete own item
router.delete("/:id", authMiddleware, deleteItem);

module.exports = router;
