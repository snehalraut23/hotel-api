require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Room = require('./models/Room'); // ✅ changed

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

/* =========================
   DB CONNECT
========================= */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.log(err));

/* =========================
   CREATE ROOM
========================= */
app.post('/rooms', async (req, res) => {
  try {
    const room = new Room(req.body);
    await room.save();
    res.json({ message: "Room Added Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* =========================
   READ ROOMS
========================= */
app.get('/rooms', async (req, res) => {
  const rooms = await Room.find().sort({ createdAt: -1 });
  res.json(rooms);
});

/* =========================
   UPDATE ROOM
========================= */
app.put('/rooms/:id', async (req, res) => {
  await Room.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Room Updated Successfully" });
});

/* =========================
   DELETE ROOM
========================= */
app.delete('/rooms/:id', async (req, res) => {
  await Room.findByIdAndDelete(req.params.id);
  res.json({ message: "Room Deleted Successfully" });
});

/* =========================
   START SERVER
========================= */
app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}`);
});