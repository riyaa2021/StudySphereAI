const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth.middleware");
const {
  startSession,
  getCurrent,
  pause,
  resume,
  stop,
  history,
  completePomodoro,
  notebookStatistics,
  dashboardStats,
} = require("../controllers/study.controller");

const { startValidation } = require("../validations/study.validation");

router.post("/start", protect, startValidation, startSession);
router.post("/pause", protect, pause);
router.post("/resume", protect, resume);
router.post("/stop", protect, stop);
router.get("/current", protect, getCurrent);
router.get("/history", protect, history);
router.post("/complete-pomodoro", protect, completePomodoro);
router.get("/notebook/:id/statistics", protect, notebookStatistics);
router.get("/dashboard", protect, dashboardStats);

module.exports = router;
