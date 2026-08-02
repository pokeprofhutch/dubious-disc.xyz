const matchService = require("../services/matchService");


async function generateMatches(req, res) {
  try {

    const matches = await matchService.generateMatches(
      req.body.roundId
    );

    res.status(201).json({
      success: true,
      data: matches
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      error: error.message
    });

  }
}


module.exports = {
  generateMatches
};