const mongoose = require("mongoose");

const studySessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    notebookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Notebook",
      required: true,
      index: true,
    },

    mode: {
      type: String,
      enum: ["normal", "pomodoro"],
      default: "normal",
    },

    // Pomodoro settings when mode === 'pomodoro'
    pomodoro: {
      focusMinutes: { type: Number, default: 25 },
      breakMinutes: { type: Number, default: 5 },
      autoStartBreak: { type: Boolean, default: false },
    },

    startTime: { type: Date },
    endTime: { type: Date },

    // accumulated paused duration in milliseconds
    pausedDurationMs: { type: Number, default: 0 },
    // timestamp when paused (null when not paused)
    pausedAt: { type: Date, default: null },

    durationMs: { type: Number, default: 0 },

    completedPomodoros: { type: Number, default: 0 },

    status: {
      type: String,
      enum: ["running", "paused", "completed", "interrupted"],
      default: "running",
    },
  },
  {
    timestamps: true,
  }
);

studySessionSchema.index({ userId: 1, notebookId: 1 });

module.exports = mongoose.model("StudySession", studySessionSchema);
