
const Item = require("../models/Item");

// CREATE LOST OR FOUND ITEM
const createItem = async (req, res) => {
  try {
    const {
      type,
      itemName,
      category,
      description,
      location,
      date
    } = req.body;

    if (!type || !itemName || !category || !description || !location || !date) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    if (!["lost", "found"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Type must be lost or found"
      });
    }

    const item = await Item.create({
      type,
      itemName,
      category,
      description,
      location,
      date,
      image: req.file ? `/uploads/${req.file.filename}` : "",
      reportedBy: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: "Item reported successfully",
      item
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL ITEMS WITH SEARCH, FILTER AND PAGINATION
const getAllItems = async (req, res) => {
  try {
    const {
      type,
      category,
      search,
      page = 1,
      limit = 10,
      sort = "newest"
    } = req.query;

    const filter = { status: "active" };

    // LOST / FOUND FILTER
    if (type) {
      if (!["lost", "found"].includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Type must be lost or found"
        });
      }

      filter.type = type;
    }

    // CATEGORY FILTER
    if (category) {
      filter.category = {
        $regex: category,
        $options: "i"
      };
    }

    // SEARCH FILTER
    if (search) {
      filter.$or = [
        { itemName: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } }
      ];
    }

    // PAGINATION
    const currentPage = Math.max(1, parseInt(page, 10) || 1);

    const itemsPerPage = Math.min(
      50,
      Math.max(1, parseInt(limit, 10) || 10)
    );

    const skip = (currentPage - 1) * itemsPerPage;

    // SORTING
    const sortOption = sort === "oldest"
      ? { createdAt: 1 }
      : { createdAt: -1 };

    const totalItems = await Item.countDocuments(filter);

    const items = await Item.find(filter)
      .populate("reportedBy", "name email")
      .sort(sortOption)
      .skip(skip)
      .limit(itemsPerPage);

    return res.status(200).json({
      success: true,
      totalItems,
      currentPage,
      totalPages: Math.ceil(totalItems / itemsPerPage),
      count: items.length,
      items
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SINGLE ITEM
const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate("reportedBy", "name email");

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    return res.status(200).json({
      success: true,
      item
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// UPDATE OWN ITEM
const updateItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    if (item.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own reports"
      });
    }

    const allowedFields = [
      "itemName",
      "category",
      "description",
      "location",
      "date"
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        item[field] = req.body[field];
      }
    });

    if (req.file) {
      item.image = `/uploads/${req.file.filename}`;
    }

    await item.save();

    return res.status(200).json({
      success: true,
      message: "Item updated successfully",
      item
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE OWN ITEM
const deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    if (item.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own reports"
      });
    }

    await item.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Item deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET LOGGED-IN USER'S REPORTED ITEMS
const getMyItems = async (req, res) => {
  try {
    const items = await Item.find({
      reportedBy: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: items.length,
      items
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// EXPORT ALL FUNCTIONS
module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
  getMyItems
};
