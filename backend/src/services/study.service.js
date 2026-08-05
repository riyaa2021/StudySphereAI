const mongoose = require("mongoose");
const StudySession = require("../models/studySession.model");
const ApiError = require("../utils/ApiError");

const createSession = async ({ userId, notebookId, mode, pomodoro }) => {
  const session = await StudySession.create({
    userId,
    notebookId,
    mode: mode || "normal",
    pomodoro: pomodoro || undefined,
    startTime: new Date(),
    status: "running",
  });

  return session;
};

const getCurrentSession = async (userId, notebookId) => {
  return await StudySession.findOne({
    userId,
    notebookId,
    status: { $in: ["running", "paused"] },
  }).sort({ createdAt: -1 });
};

const pauseSession = async (sessionId, userId) => {
  const session = await StudySession.findOne({ _id: sessionId, userId });
  if (!session) throw new ApiError(404, "Session not found");
  if (session.status !== "running") throw new ApiError(400, "Session not running");

  session.pausedAt = new Date();
  session.status = "paused";
  await session.save();
  return session;
};

const resumeSession = async (sessionId, userId) => {
  const session = await StudySession.findOne({ _id: sessionId, userId });
  if (!session) throw new ApiError(404, "Session not found");
  if (session.status !== "paused") throw new ApiError(400, "Session not paused");

  // accumulate paused duration
  const pausedAt = session.pausedAt || new Date();
  const delta = Date.now() - new Date(pausedAt).getTime();
  session.pausedDurationMs = (session.pausedDurationMs || 0) + delta;
  session.pausedAt = null;
  session.status = "running";
  await session.save();
  return session;
};

const stopSession = async ({ sessionId, userId, interrupted = false }) => {
  const session = await StudySession.findOne({ _id: sessionId, userId });
  if (!session) throw new ApiError(404, "Session not found");
  if (session.status === "completed" || session.status === "interrupted") throw new ApiError(400, "Session already ended");

  // if paused, account for pausedAt
  if (session.pausedAt) {
    const delta = Date.now() - new Date(session.pausedAt).getTime();
    session.pausedDurationMs = (session.pausedDurationMs || 0) + delta;
    session.pausedAt = null;
  }

  session.endTime = new Date();
  const rawDuration = new Date(session.endTime).getTime() - new Date(session.startTime).getTime();
  session.durationMs = Math.max(0, rawDuration - (session.pausedDurationMs || 0));
  session.status = interrupted ? "interrupted" : "completed";

  await session.save();
  return session;
};

const completePomodoro = async (sessionId, userId) => {
  const session = await StudySession.findOne({ _id: sessionId, userId });
  if (!session) throw new ApiError(404, "Session not found");

  session.completedPomodoros = (session.completedPomodoros || 0) + 1;
  await session.save();
  return session;
};

const listSessions = async ({ userId, notebookId, from, to, limit = 50 }) => {
  const query = { userId };
  if (notebookId) query.notebookId = notebookId;
  if (from || to) query.startTime = {};
  if (from) query.startTime.$gte = new Date(from);
  if (to) query.startTime.$lte = new Date(to);

  return await StudySession.find(query).sort({ startTime: -1 }).limit(limit);
};

const getEffectiveDurationExpression = () => ({
  $switch: {
    branches: [
      {
        case: { $in: ["$status", ["completed", "interrupted"]] },
        then: { $ifNull: ["$durationMs", 0] },
      },
      {
        case: { $eq: ["$status", "paused"] },
        then: {
          $max: [
            {
              $subtract: [
                {
                  $subtract: [
                    { $ifNull: ["$pausedAt", "$$NOW"] },
                    "$startTime",
                  ],
                },
                { $ifNull: ["$pausedDurationMs", 0] },
              ],
            },
            0,
          ],
        },
      },
    ],
    default: {
      $max: [
        {
          $subtract: [
            {
              $subtract: ["$$NOW", "$startTime"],
            },
            { $ifNull: ["$pausedDurationMs", 0] },
          ],
        },
        0,
      ],
    },
  },
});

const getNotebookStatistics = async (userId, notebookId) => {
  const match = {
    userId: new mongoose.Types.ObjectId(userId),
    notebookId: new mongoose.Types.ObjectId(notebookId),
    status: { $in: ["running", "paused", "completed", "interrupted"] },
  };

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const stats = await StudySession.aggregate([
    { $match: match },
    {
      $addFields: {
        effectiveMs: getEffectiveDurationExpression(),
      },
    },
    {
      $group: {
        _id: null,
        totalMs: { $sum: "$effectiveMs" },
        sessions: { $sum: 1 },
        avgMs: { $avg: "$effectiveMs" },
        maxMs: { $max: "$effectiveMs" },
        completedPomodoros: { $sum: "$completedPomodoros" },
      },
    },
  ]);

  const today = await StudySession.aggregate([
    { $match: { ...match, startTime: { $gte: startOfToday } } },
    {
      $addFields: {
        effectiveMs: getEffectiveDurationExpression(),
      },
    },
    { $group: { _id: null, totalMs: { $sum: "$effectiveMs" } } },
  ]);

  const week = await StudySession.aggregate([
    { $match: { ...match, startTime: { $gte: startOfWeek } } },
    {
      $addFields: {
        effectiveMs: getEffectiveDurationExpression(),
      },
    },
    { $group: { _id: null, totalMs: { $sum: "$effectiveMs" } } },
  ]);

  const month = await StudySession.aggregate([
    { $match: { ...match, startTime: { $gte: startOfMonth } } },
    {
      $addFields: {
        effectiveMs: getEffectiveDurationExpression(),
      },
    },
    { $group: { _id: null, totalMs: { $sum: "$effectiveMs" } } },
  ]);

  const res = stats[0] || { totalMs: 0, sessions: 0, avgMs: 0, maxMs: 0, completedPomodoros: 0 };

  return {
    totalMs: res.totalMs || 0,
    sessions: res.sessions || 0,
    avgMs: Math.round(res.avgMs || 0),
    longestMs: res.maxMs || 0,
    completedPomodoros: res.completedPomodoros || 0,
    todayMs: (today[0] && today[0].totalMs) || 0,
    weekMs: (week[0] && week[0].totalMs) || 0,
    monthMs: (month[0] && month[0].totalMs) || 0,
  };
};

const getDashboardStats = async (userId) => {
  const uid = new mongoose.Types.ObjectId(userId);
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  // total and sessions
  const totals = await StudySession.aggregate([
    { $match: { userId: uid, status: { $in: ["running", "paused", "completed", "interrupted"] } } },
    {
      $addFields: {
        effectiveMs: getEffectiveDurationExpression(),
      },
    },
    {
      $group: {
        _id: null,
        totalMs: { $sum: "$effectiveMs" },
        sessions: { $sum: 1 },
        avgMs: { $avg: "$effectiveMs" },
      },
    },
  ]);

  const today = await StudySession.aggregate([
    { $match: { userId: uid, status: { $in: ["running", "paused", "completed", "interrupted"] }, startTime: { $gte: startOfToday } } },
    {
      $addFields: {
        effectiveMs: getEffectiveDurationExpression(),
      },
    },
    { $group: { _id: null, totalMs: { $sum: "$effectiveMs" } } },
  ]);

  const week = await StudySession.aggregate([
    { $match: { userId: uid, status: { $in: ["running", "paused", "completed", "interrupted"] }, startTime: { $gte: startOfWeek } } },
    {
      $addFields: {
        effectiveMs: getEffectiveDurationExpression(),
      },
    },
    { $group: { _id: null, totalMs: { $sum: "$effectiveMs" } } },
  ]);

  const month = await StudySession.aggregate([
    { $match: { userId: uid, status: { $in: ["running", "paused", "completed", "interrupted"] }, startTime: { $gte: startOfMonth } } },
    {
      $addFields: {
        effectiveMs: getEffectiveDurationExpression(),
      },
    },
    { $group: { _id: null, totalMs: { $sum: "$effectiveMs" } } },
  ]);

  // most studied notebook
  const perNotebook = await StudySession.aggregate([
    { $match: { userId: uid, status: { $in: ["completed", "interrupted"] } } },
    {
      $group: {
        _id: "$notebookId",
        totalMs: { $sum: "$durationMs" },
        sessions: { $sum: 1 },
      },
    },
    { $sort: { totalMs: -1 } },
  ]);

  const totalsRes = totals[0] || { totalMs: 0, sessions: 0, avgMs: 0 };

  return {
    totalMs: totalsRes.totalMs || 0,
    sessions: totalsRes.sessions || 0,
    avgMs: Math.round(totalsRes.avgMs || 0),
    todayMs: (today[0] && today[0].totalMs) || 0,
    weekMs: (week[0] && week[0].totalMs) || 0,
    monthMs: (month[0] && month[0].totalMs) || 0,
    mostStudiedNotebook: perNotebook[0] || null,
    leastStudiedNotebook: perNotebook.length ? perNotebook[perNotebook.length - 1] : null,
  };
};

module.exports = {
  createSession,
  getCurrentSession,
  pauseSession,
  resumeSession,
  stopSession,
  completePomodoro,
  listSessions,
  getNotebookStatistics,
  getDashboardStats,
};
