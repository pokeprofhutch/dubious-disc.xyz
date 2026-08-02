const express = require("express");
const router = express.Router();

const verificationController = require("../controllers/verification.controller");

router.post(
  "/",
  verificationController.createVerification
);

router.get(
  "/user/:userId",
  verificationController.getUserVerifications
);

module.exports = router;