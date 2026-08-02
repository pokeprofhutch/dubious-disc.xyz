const express = require("express");

const router = express.Router();

const registrationController =
  require("../controllers/registrationController");


router.post(
  "/",
  registrationController.createRegistration
);


router.get(
  "/event/:eventId",
  registrationController.getEventRegistrations
);


router.get(
  "/user/:userId",
  registrationController.getUserRegistrations
);

router.delete(
  "/:id",
  registrationController.removeRegistration
);

router.patch(
  "/:id/status",
  registrationController.updateRegistrationStatus
);

module.exports = router;