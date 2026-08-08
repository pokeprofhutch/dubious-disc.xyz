const express = require("express");
const cors = require("cors");
const standingsRoutes = require("./routes/standingsRoutes");
require("dotenv").config();

const verificationRoutes = require("./routes/verification.routes");

const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const roundRoutes = require("./routes/roundRoutes");
const matchRoutes = require("./routes/matchRoutes");

console.log("registrationRoutes:", registrationRoutes);
console.log("matchRoutes:", matchRoutes);

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/verifications", verificationRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/rounds", roundRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/standings", standingsRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Dubious Disc API running",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Dubious Disc API running on port ${PORT}`);
});