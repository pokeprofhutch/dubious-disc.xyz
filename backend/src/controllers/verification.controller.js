const verificationService = require("../services/verification.service");

async function createVerification(req, res) {
  try {
    const verification = await verificationService.createVerification(req.body);

    res.status(201).json({
      success: true,
      data: verification,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}

async function getUserVerifications(req, res) {
  try {
    const verifications =
      await verificationService.getUserVerifications(req.params.userId);

    res.json({
      success: true,
      data: verifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}

module.exports = {
  createVerification,
  getUserVerifications,
};