const registrationService = require("../services/registrationService");


async function createRegistration(req, res) {
  try {
    const registration = await registrationService.registerUser(req.body);

    res.status(201).json({
      success: true,
      data: registration
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}


async function getEventRegistrations(req, res) {
  try {
    const registrations =
      await registrationService.getEventRegistrations(req.params.eventId);

    res.json({
      success: true,
      data: registrations
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}


async function getUserRegistrations(req, res) {
  try {
    const registrations =
      await registrationService.getUserRegistrations(req.params.userId);

    res.json({
      success: true,
      data: registrations
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}

async function removeRegistration(req, res) {
  try {
    const registration =
      await registrationService.removeRegistration(req.params.id);

    res.json({
      success: true,
      data: registration
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}

async function updateRegistrationStatus(req, res) {
  try {
    const registration =
      await registrationService.updateRegistrationStatus(
        req.params.id,
        req.body.status
      );

    res.json({
      success: true,
      data: registration
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}

module.exports = {
  createRegistration,
  getEventRegistrations,
  getUserRegistrations,
  removeRegistration,
  updateRegistrationStatus
};