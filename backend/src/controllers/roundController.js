const roundService = require("../services/roundService");


async function createRound(req, res) {

  try {

    const round = await roundService.createRound(
      req.body
    );

    res.status(201).json({
      success: true,
      data: round,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      error: error.message,
    });

  }
}


async function getEventRounds(req, res) {

  try {

    const rounds =
      await roundService.getEventRounds(
        req.params.eventId
      );

    res.json({
      success: true,
      data: rounds,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      error: error.message,
    });

  }
}


async function completeRound(req, res) {

  try {

    const round =
      await roundService.completeRound(
        req.params.roundId
      );

    res.json({
      success: true,
      data: round,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      error: error.message,
    });

  }
}


module.exports = {
  createRound,
  getEventRounds,
  completeRound,
};