const matchService = require("../services/matchService");

async function generateMatches(req, res) {
  try {
    const matches = await matchService.generateMatches(
      req.body.roundId
    );

    res.status(201).json({
      success: true,
      data: matches,
    });
  } catch (error) {
    console.error("generateMatches error:", error);

    res.status(400).json({
      success: false,
      error: error.message,
      stack: error.stack,
    });
  }
}

async function recordMatchResult(req, res) {
  try {
    const match = await matchService.recordMatchResult(
      req.params.matchId,
      req.body.winnerId,
      req.body.result
    );

    res.json({
      success: true,
      data: match,
    });
  } catch (error) {
    console.error("recordMatchResult error:", error);

    res.status(400).json({
      success: false,
      error: error.message,
      stack: error.stack,
    });
  }
}

module.exports = {
  generateMatches,
  recordMatchResult,
};