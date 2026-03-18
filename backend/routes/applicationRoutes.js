const express = require("express");
const router = express.Router();

const controller = require("../controllers/applicationController");

router.post("/apply", controller.apply);
router.get("/status/:id", controller.checkStatus);
router.post("/verify-otp", controller.verifyOtp);

module.exports = router;