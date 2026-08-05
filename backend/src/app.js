const express = require("express");
const cors = require("cors");
const errorHandler = require("./middlewares/error.middleware");

const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");
const notebookRoutes = require("./routes/notebook.routes");
const noteRoutes = require("./routes/note.routes");
const aiRoutes = require("./routes/ai.routes");
const studyRoutes = require("./routes/study.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/notebooks", notebookRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/study", studyRoutes);

// register error handler after all routes
app.use(errorHandler);

module.exports = app;