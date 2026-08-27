const Room = require("../models/Room");

// ==========================
// GET ALL ROOMS
// ==========================

const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({
      createdAt: -1,
    });

    res.json(rooms);
  } catch (error) {
    console.error(
      "Get rooms error:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch rooms",
      error: error.message,
    });
  }
};

// ==========================
// GET SINGLE ROOM
// ==========================

const getRoom = async (req, res) => {
  try {
    const room =
      await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    res.json(room);
  } catch (error) {
    console.error(
      "Get room error:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch room",
      error: error.message,
    });
  }
};

// ==========================
// CREATE ROOM
// ==========================

const createRoom = async (req, res) => {
  try {
    const {
      name,
      type,
      description,
      price,
      capacity,
      totalRooms,
      beds,
      amenities,
      available,
    } = req.body;

    // ==========================
    // PARSE AMENITIES
    // ==========================

    let parsedAmenities = [];

    if (amenities) {
      try {
        parsedAmenities =
          JSON.parse(amenities);
      } catch {
        parsedAmenities =
          amenities
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);
      }
    }

    // ==========================
    // GET UPLOADED IMAGES
    // ==========================

    const images = (
      req.files || []
    ).map(
      (file) =>
        `/uploads/${file.filename}`
    );

    // ==========================
    // CREATE ROOM
    // ==========================

    const room =
      await Room.create({
        name,
        type,
        description,
        price,
        capacity,

        totalRooms:
          Number(totalRooms) || 1,

        beds,

        amenities:
          parsedAmenities,

        images,

        available:
          available !== undefined
            ? available === "true" ||
              available === true
            : true,
      });

    res.status(201).json({
      message:
        "Room created successfully",
      room,
    });
  } catch (error) {
    console.error(
      "Create room error:",
      error
    );

    res.status(500).json({
      message: "Failed to create room",
      error: error.message,
    });
  }
};

// ==========================
// UPDATE ROOM
// ==========================

const updateRoom = async (req, res) => {
  try {
    const room =
      await Room.findById(
        req.params.id
      );

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    // ==========================
    // BASIC FIELDS
    // ==========================

    const fields = [
      "name",
      "type",
      "description",
      "price",
      "capacity",
      "beds",
      "available",
    ];

    fields.forEach((field) => {
      if (
        req.body[field] !==
        undefined
      ) {
        room[field] =
          req.body[field];
      }
    });

    // ==========================
    // TOTAL ROOMS
    // ==========================

    if (
      req.body.totalRooms !==
      undefined
    ) {
      const totalRooms =
        Number(
          req.body.totalRooms
        );

      if (
        !Number.isInteger(
          totalRooms
        ) ||
        totalRooms < 1
      ) {
        return res.status(400).json({
          message:
            "Number of rooms must be at least 1.",
        });
      }

      room.totalRooms =
        totalRooms;
    }

    // ==========================
    // AMENITIES
    // ==========================

    if (req.body.amenities) {
      try {
        room.amenities =
          JSON.parse(
            req.body.amenities
          );
      } catch {
        room.amenities =
          req.body.amenities
            .split(",")
            .map(
              (item) =>
                item.trim()
            )
            .filter(Boolean);
      }
    }

    // ==========================
    // NEW IMAGES
    // ==========================

    const newImages = (
      req.files || []
    ).map(
      (file) =>
        `/uploads/${file.filename}`
    );

    if (
      newImages.length > 0
    ) {
      room.images =
        newImages;
    }

    // ==========================
    // SAVE
    // ==========================

    await room.save();

    res.json({
      message:
        "Room updated successfully",
      room,
    });
  } catch (error) {
    console.error(
      "Update room error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to update room",
      error: error.message,
    });
  }
};

// ==========================
// DELETE ROOM
// ==========================

const deleteRoom = async (req, res) => {
  try {
    const room =
      await Room.findById(
        req.params.id
      );

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    await room.deleteOne();

    res.json({
      message:
        "Room deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete room error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to delete room",
      error: error.message,
    });
  }
};

module.exports = {
  getRooms,
  getRoom,
  createRoom,
  updateRoom,
  deleteRoom,
};