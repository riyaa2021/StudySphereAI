const { asyncHandler } = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const studyService = require("../services/study.service");

const startSession = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { notebookId, mode, pomodoro } = req.body;
  if (!notebookId) throw new ApiError(400, "notebookId is required");

  const session = await studyService.createSession({ userId, notebookId, mode, pomodoro });
  res.status(201).json(new ApiResponse(201, "Session started", session));
});

const getCurrent = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const notebookId = req.query.notebookId;
  const session = await studyService.getCurrentSession(userId, notebookId);
  res.status(200).json(new ApiResponse(200, "Current session", session));
});

const pause = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { sessionId } = req.body;
  if (!sessionId) throw new ApiError(400, "sessionId is required");
  const session = await studyService.pauseSession(sessionId, userId);
  res.status(200).json(new ApiResponse(200, "Session paused", session));
});

const resume = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { sessionId } = req.body;
  if (!sessionId) throw new ApiError(400, "sessionId is required");
  const session = await studyService.resumeSession(sessionId, userId);
  res.status(200).json(new ApiResponse(200, "Session resumed", session));
});

const stop = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { sessionId, interrupted } = req.body;
  if (!sessionId) throw new ApiError(400, "sessionId is required");
  const session = await studyService.stopSession({ sessionId, userId, interrupted });
  res.status(200).json(new ApiResponse(200, "Session stopped", session));
});

const history = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { notebookId, from, to, limit } = req.query;
  const sessions = await studyService.listSessions({ userId, notebookId, from, to, limit });
  res.status(200).json(new ApiResponse(200, "Sessions fetched", sessions));
});

const notebookStatistics = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const notebookId = req.params.id;
  const stats = await studyService.getNotebookStatistics(userId, notebookId);
  res.status(200).json(new ApiResponse(200, "Notebook statistics", stats));
});

const dashboardStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const stats = await studyService.getDashboardStats(userId);
  res.status(200).json(new ApiResponse(200, "Dashboard statistics", stats));
});

const completePomodoro = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { sessionId } = req.body;
  if (!sessionId) throw new ApiError(400, "sessionId is required");
  const session = await studyService.completePomodoro(sessionId, userId);
  res.status(200).json(new ApiResponse(200, "Pomodoro completed", session));
});

module.exports = {
  startSession,
  getCurrent,
  pause,
  resume,
  stop,
  history,
  completePomodoro,
  notebookStatistics,
  dashboardStats,
};
