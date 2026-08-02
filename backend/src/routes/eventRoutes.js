const express = require("express");
const router = express.Router();

const eventController = require("../controllers/eventController");


router.post(
  "/",
  eventController.createEvent
);

router.put(
  "/:id",
  eventController.updateEvent
);

router.patch(
  "/:id/status",
  eventController.updateEventStatus
);

router.get(
  "/",
  eventController.getEvents
);
router.get(
  "/organizer/:organizerId",
  eventController.getOrganizerEvents
);

router.get(
  "/:id",
  eventController.getEvent
);


module.exports = router;