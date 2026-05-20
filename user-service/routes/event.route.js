// user service -> route -> event.route.js

const express = require('express');
const router = express.Router();
const eventController = require('../controllers/event.controller');

router.post('/', eventController.event);

module.exports = router;
