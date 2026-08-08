const express = require("express");

const router = express.Router();

const standingsController = require("../controllers/standingsController");


router.get(
  "/event/:eventId",
  standingsController.getEventStandings
);


module.exports = router;