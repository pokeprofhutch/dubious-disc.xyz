const express = require("express");

const router = express.Router();

const matchController = require("../controllers/matchController");


router.post(
  "/generate",
  matchController.generateMatches
);


router.patch(
  "/:matchId/result",
  matchController.recordMatchResult
);


module.exports = router;