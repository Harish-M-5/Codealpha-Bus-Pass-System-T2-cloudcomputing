require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* ===============================
   MongoDB Connection
================================= */

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err.message));

/* ===============================
   Booking Schema
================================= */

const bookingSchema = new mongoose.Schema({
  name: String,
  movie: String
});

const Booking = mongoose.model("Booking", bookingSchema);

/* ===============================
   Routes
================================= */

// Test Route
app.get("/", (req, res) => {
  res.json({ message: "Backend Working 🚀" });
});

// Create Booking
app.post("/book", async (req, res) => {
  try {
    const { name, movie } = req.body;

    if (!name || !movie) {
      return res.status(400).json({ error: "All fields required" });
    }

    const newBooking = new Booking({ name, movie });
    await newBooking.save();

    res.status(201).json({ message: "Ticket Booked Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Bookings
app.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete Booking
app.delete("/book/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking Deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ===============================
   Start Server
================================= */

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
