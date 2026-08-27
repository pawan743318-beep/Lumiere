const express = require("express");

const {
  getRooms,
  getRoom,
  createRoom,
  updateRoom,
  deleteRoom,
} = require("../controllers/roomController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// ==========================
// PUBLIC ROUTES
// ==========================

router.get("/", getRooms);

router.get("/:id", getRoom);

// ==========================
// ADMIN ROUTES
// ==========================

// Add room - 3 to 4 images
router.post(
  "/",
  protect,
  adminOnly,
  upload.array("images", 4),
  createRoom
);

// Update room - up to 4 images
router.put(
  "/:id",
  protect,
  adminOnly,
  upload.array("images", 4),
  updateRoom
);

// Delete room
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteRoom
);

module.exports = router;