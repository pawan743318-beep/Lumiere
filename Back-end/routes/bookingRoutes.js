const express = require("express");

const {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
} = require("../controllers/bookingcontroller");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createBooking);

router.get("/my", protect, getMyBookings);

router.get(
  "/",
  protect,
  adminOnly,
  getAllBookings
);

router.patch(
  "/:id/status",
  protect,
  adminOnly,
  updateBookingStatus
);

module.exports = router;