const express = require("express");
const router = express.Router(); // ❗ bukan Routes

const { getServiceHp } = require("../controllers/serviceHpController");

router.get("/service-hp", getServiceHp);

module.exports = router;
