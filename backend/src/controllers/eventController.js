const eventService = require("../services/eventService");


async function createEvent(req, res) {
  try {
    const event = await eventService.createEvent(req.body);

    res.status(201).json({
      success: true,
      data: event
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}


async function updateEvent(req, res) {
  try {
    const event =
      await eventService.updateEvent(
        req.params.id,
        req.body
      );

    res.json({
      success: true,
      data: event
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}

async function updateEventStatus(req, res) {
  try {
    const event =
      await eventService.updateEventStatus(
        req.params.id,
        req.body.status
      );

    res.json({
      success: true,
      data: event
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}

async function getEvents(req, res) {
  try {
    const events = await eventService.getEvents();

    res.json({
      success: true,
      data: events
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}


async function getOrganizerEvents(req, res) {
  try {
    const events =
      await eventService.getOrganizerEvents(
        req.params.organizerId
      );

    res.json({
      success: true,
      data: events
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}


async function getEvent(req, res) {
  try {
    const event =
      await eventService.getEvent(req.params.id);

    res.json({
      success: true,
      data: event
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}


module.exports = {
  createEvent,
  updateEvent,
  updateEventStatus,
  getEvents,
  getOrganizerEvents,
  getEvent
};