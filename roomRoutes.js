const express = require("express");
const router = express.Router();
const Room = require("../models/Room");

/* =========================
   CREATE ROOM
========================= */
router.post("/", async (req, res) => {
  try {
    const { roomNumber, type, price, status } = req.body;

    // prevent duplicate room number
    const exists = await Room.findOne({ roomNumber });
    if (exists) {
      return res.status(400).json({ message: "Room already exists" });
    }

    const room = new Room({
      roomNumber,
      type,
      price,
      status
    });

    await room.save();

    res.json({ message: "✅ Room Added Successfully", room });

  } catch (err) {
    res.status(500).json({ message: "❌ Failed to add room", error: err.message });
  }
});

/* =========================
   READ ALL ROOMS
========================= */
router.get("/", async (req, res) => {
  try {
    const rooms = await Room.find().sort({ createdAt: -1 });
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: "❌ Failed to fetch rooms" });
  }
});

/* =========================
   READ SINGLE ROOM
========================= */
router.get("/:id", async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.json(room);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching room" });
  }
});

/* =========================
   UPDATE ROOM
========================= */
router.put("/:id", async (req, res) => {
  try {
    await Room.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "✅ Room Updated Successfully" });
  } catch (err) {
    res.status(500).json({ message: "❌ Update failed" });
  }
});

/* =========================
   DELETE ROOM
========================= */
router.delete("/:id", async (req, res) => {
  try {
    await Room.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Room Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: "❌ Delete failed" });
  }
});

module.exports = router;