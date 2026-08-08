const express = require("express");

const router = express.Router();

const roundController = require("../controllers/roundController");


router.post(
  "/",
  roundController.createRound
);


router.get(
  "/event/:eventId",
  roundController.getEventRounds
);


router.patch(
  "/:roundId/complete",
  roundController.completeRound
);


module.exports = router;