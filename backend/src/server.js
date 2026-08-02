const express = require("express");
const cors = require("cors");
require("dotenv").config();

const verificationRoutes = require("./routes/verification.routes");

const eventRoutes = require("./routes/eventRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/verifications", verificationRoutes);
app.use("/api/events", eventRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Dubious Disc API running",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Dubious Disc API running on port ${PORT}`);
});