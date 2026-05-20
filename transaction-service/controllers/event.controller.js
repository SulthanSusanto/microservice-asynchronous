const axios = require('axios');
const db = require('../models');
const User = db.User;

exports.event = async (req, res) => {
  try {
    const events = req.body;

    const transaction = await User.create(events);

    console.log('Transaction Created', events);
    res.send('ok');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
