const express = require("express");
const router = express.Router();

const wakeup = require("./reveil");

router.use("/wakeup", wakeup);

module.exports = router;