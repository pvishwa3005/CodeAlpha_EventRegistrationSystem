const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    registerEvent,
    getMyRegistrations,
    cancelRegistration
} = require("../controllers/registrationController");

router.post("/", protect, registerEvent);
router.get("/my", protect, getMyRegistrations);
router.patch("/:id/cancel", protect, cancelRegistration);

module.exports = router;
