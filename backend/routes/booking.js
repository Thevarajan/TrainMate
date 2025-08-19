const express = require('express');
const Booking = require('../models/Booking');
const Train = require('../models/Train');
const mongoose = require('mongoose');
const router = express.Router();

router.post('/', async (req, res) => {
  const { user, train, seats, date } = req.body;
  const trainDoc = await Train.findById(train);

  if (!trainDoc || trainDoc.seats < seats) {
    return res.status(400).json({ error: "Not enough seats" });
  }

  trainDoc.seats -= seats;
  await trainDoc.save();

  const booking = await Booking.create({
    user,
    train,
    trainSnapshot: {
      name: trainDoc.name,
      number: trainDoc.number,
      from: trainDoc.from,
      to: trainDoc.to,
      schedule: trainDoc.schedule
    },
    seats,
    date
  });

  res.json(booking);
});

router.get('/user/:uid', async (req, res) => {
  console.log('Received GET /user/:uid with param:', req.params.uid);
  try {
    const userId = new mongoose.Types.ObjectId(req.params.uid);
    console.log('Parsed userId:', userId);
    const bookings = await Booking.find({ user: userId });
    console.log('Found bookings:', bookings);
    res.json(bookings);
  } catch (err) {
    console.error('Error in GET /user/:uid:', err);
    res.status(400).json({ error: "Invalid user ID or server error" });
  }
});

module.exports = router;
