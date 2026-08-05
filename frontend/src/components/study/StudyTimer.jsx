import React, { useEffect, useState, useRef } from "react";
import {
  startSession,
  pauseSession,
  resumeSession,
  stopSession,
  getCurrentSession,
  // new endpoint
} from "../../services/study.service";
import { completePomodoro } from "../../services/study.service";

function formatMs(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hrs = Math.floor(totalSeconds / 3600)
    .toString()
    .padStart(2, "0");
  const mins = Math.floor((totalSeconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const secs = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

export default function StudyTimer({ notebookId }) {
  const [session, setSession] = useState(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [mode, setMode] = useState("normal");
  const [isInBreak, setIsInBreak] = useState(false);
  const [focusMs, setFocusMs] = useState(25 * 60 * 1000);
  const [breakMs, setBreakMs] = useState(5 * 60 * 1000);
  const [remainingMs, setRemainingMs] = useState(0);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const audioRef = useRef(null);
  const intervalRef = useRef(null);

  // restore session on mount
  useEffect(() => {
    let mounted = true;
    const restore = async () => {
      try {
        const s = await getCurrentSession(notebookId);
        if (!mounted) return;
        if (s) {
              setSession(s);
              // restore pomodoro state if present
              setMode(s.mode || "normal");
              if (s.mode === "pomodoro" && s.pomodoro) {
                const fMs = (s.pomodoro.focusMinutes || 25) * 60 * 1000;
                const bMs = (s.pomodoro.breakMinutes || 5) * 60 * 1000;
                setFocusMs(fMs);
                setBreakMs(bMs);
                setCompletedPomodoros(s.completedPomodoros || 0);
                // compute remaining for current cycle using local vars
                const now = Date.now();
                const start = new Date(s.startTime).getTime();
                const elapsedTotal = now - start - (s.pausedDurationMs || 0);
                const cycleElapsed = elapsedTotal % (fMs + bMs);
                if (cycleElapsed < fMs) {
                  setIsInBreak(false);
                  setRemainingMs(fMs - cycleElapsed);
                } else {
                  setIsInBreak(true);
                  setRemainingMs(fMs + bMs - cycleElapsed);
                }
              } else {
                computeElapsed(s);
              }
              if (s.status === "running") startTicker();
            }
      } catch (err) {
        console.error(err);
      }
    };
    restore();
    return () => {
      mounted = false;
      stopTicker();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notebookId]);

  const computeElapsed = (s) => {
    if (!s || !s.startTime) return setElapsedMs(0);
    const start = new Date(s.startTime).getTime();
    const now = Date.now();
    let elapsed = now - start - (s.pausedDurationMs || 0);
    if (s.status === "paused" && s.pausedAt) {
      elapsed = new Date(s.pausedAt).getTime() - start - (s.pausedDurationMs || 0);
    }
    if (s.durationMs && (s.status === "completed" || s.status === "interrupted")) {
      elapsed = s.durationMs;
    }
    setElapsedMs(Math.max(0, elapsed));
  };

  // helper to play sound and notify
  const notify = (title, body) => {
    try {
      if (window.Notification && Notification.permission === "granted") {
        new Notification(title, { body });
      }
      if (audioRef.current) audioRef.current.play().catch(() => {});
    } catch (e) {
      console.error(e);
    }
  };

  const startTicker = () => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      // update depending on mode
      if (mode === "pomodoro") {
        setRemainingMs((prev) => {
          const next = prev - 1000;
          if (next <= 0) {
            // focus or break ended
            if (!isInBreak) {
              // completed a focus session
              notify("Focus complete", "Take a break or continue");
              // increment on server
              if (session && session._id) {
                completePomodoro(session._id).then((s) => {
                  setCompletedPomodoros(s.completedPomodoros || 0);
                }).catch(console.error);
              }
            } else {
              notify("Break complete", "Get ready for the next focus session");
            }

            // toggle break/focus
            setIsInBreak((prevB) => !prevB);
            // reset remaining for next segment
            return (!isInBreak ? breakMs : focusMs);
          }
          return next;
        });
      } else {
        setElapsedMs((prev) => prev + 1000);
      }
    }, 1000);
  };

  const stopTicker = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleStart = async (mode = "normal") => {
    try {
      const payload = { notebookId, mode };
      if (mode === "pomodoro") {
        payload.pomodoro = { focusMinutes: Math.round(focusMs / 60000), breakMinutes: Math.round(breakMs / 60000), autoStartBreak: true };
      }
      const s = await startSession(payload);
      setSession(s);
      setMode(s.mode || mode);
      if (s.mode === "pomodoro" && s.pomodoro) {
        setFocusMs((s.pomodoro.focusMinutes || 25) * 60 * 1000);
        setBreakMs((s.pomodoro.breakMinutes || 5) * 60 * 1000);
        setRemainingMs((s.pomodoro.focusMinutes || 25) * 60 * 1000);
        setIsInBreak(false);
      } else {
        computeElapsed(s);
      }
      startTicker();
      // persist session id for reload recovery
      localStorage.setItem(`studySession:${notebookId}`, s._id);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePause = async () => {
    if (!session) return;
    try {
      const s = await pauseSession(session._id);
      setSession(s);
      computeElapsed(s);
      stopTicker();
    } catch (err) {
      console.error(err);
    }
  };

  const handleResume = async () => {
    if (!session) return;
    try {
      const s = await resumeSession(session._id);
      setSession(s);
      computeElapsed(s);
      startTicker();
    } catch (err) {
      console.error(err);
    }
  };

  const handleStop = async (interrupted = false) => {
    if (!session) return;
    try {
      const s = await stopSession(session._id, interrupted);
      // stop server-side session and clear local session so UI shows Start buttons
      stopTicker();
      localStorage.removeItem(`studySession:${notebookId}`);

      // preserve completed count but reset session state in UI
      setCompletedPomodoros(s.completedPomodoros || 0);
      setSession(null);
      setMode("normal");
      setIsInBreak(false);
      setRemainingMs(focusMs);
      setElapsedMs(0);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4 border-b border-[#2A2A40]">
      <h3 className="text-sm text-zinc-300 font-semibold">Study Timer</h3>
      <div className="mt-2 flex items-center gap-4">
        <div className="text-2xl font-mono text-white">{mode === "pomodoro" ? formatMs(remainingMs) : formatMs(elapsedMs)}</div>

        <audio ref={audioRef} src="/sounds/notify.mp3" />

        <div className="flex gap-2">
          {!session && (
            <>
              <button onClick={() => handleStart("normal")} className="btn">Start</button>
              <button onClick={() => handleStart("pomodoro")} className="btn">Start Pomodoro</button>
            </>
          )}

          {session && session.status === "running" && (
            <>
              <button onClick={handlePause} className="btn">Pause</button>
              <button onClick={() => handleStop(false)} className="btn">Stop</button>
            </>
          )}

          {session && session.status === "paused" && (
            <>
              <button onClick={handleResume} className="btn">Resume</button>
              <button onClick={() => handleStop(true)} className="btn">Stop</button>
            </>
          )}
        </div>
      </div>
      {mode === "pomodoro" && (
        <div className="mt-3 text-sm text-zinc-400">Completed Pomodoros: {completedPomodoros}</div>
      )}
    </div>
  );
}
