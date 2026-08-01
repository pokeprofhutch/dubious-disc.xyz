const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Dubious Disc API is online",
        version: "v1"
    });
});

app.listen(PORT, () => {
    console.log(`Dubious Disc API running on port ${PORT}`);
});