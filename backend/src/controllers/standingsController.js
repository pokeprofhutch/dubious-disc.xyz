const standingsService = require("../services/standingsService");


async function getEventStandings(req, res) {

  try {

    const standings =
      await standingsService.getEventStandings(
        req.params.eventId
      );

    res.json({
      success: true,
      data: standings,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      error: error.message,
    });

  }
}


module.exports = {
  getEventStandings,
};