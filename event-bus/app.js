const express = require('express');
const axios = require('axios');

const app = express();

app.use(express.json());

app.post('/events', (req, res) => {
  const event = req.body;

  // submit event to service
  axios.post('http://localhost:4001/api/events', event);
  // transaction
  axios.post('http://localhost:4003/api/events', event);
  console.log('event emitted');

  res.send('Event Submitted');
});

app.listen(4005, () => {
  console.log('run on port 4005');
});
