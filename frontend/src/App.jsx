import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { Toaster } from "sonner";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Notebook from "./pages/Notebook";
import Productivity from "./pages/Productivity";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default Route */}
        <Route
          path="/"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />

        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/productivity"
          element={
            <ProtectedRoute>
              <Productivity />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notebooks/:id"
          element={
            <ProtectedRoute>
              <Notebook />
            </ProtectedRoute>
          }
        />

        {/* 404 Route */}
        <Route
          path="*"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />
      </Routes>

        <Toaster
        richColors
        theme="dark"
        position="top-right"
        closeButton
    />      
    </BrowserRouter>
  );
}

export default App;

//BrowserRouter is the engine that makes routing work. It connects your React app to the browser's URL history.
//Routes: A container that looks at the current URL and decides which of its child Route components should be rendered.
//Route: Defines a single URL path and specifies what component should show up when the user visits that path.
//Navigate: A component that instantly redirects the user to a different URL as soon as it is rendered.