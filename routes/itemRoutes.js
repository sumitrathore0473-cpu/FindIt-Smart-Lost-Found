
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
  getMyItems
} = require("../controllers/itemController");

// GET ALL ITEMS
router.get("/", getAllItems);

// GET LOGGED-IN USER'S ITEMS
router.get("/my-items", authMiddleware, getMyItems);

// GET SINGLE ITEM
router.get("/:id", getItemById);

// CREATE ITEM
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  createItem
);

// UPDATE OWN ITEM
router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  updateItem
);

// DELETE OWN ITEM
router.delete("/:id", authMiddleware, deleteItem);

module.exports = router;
