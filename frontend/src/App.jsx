import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import AkunCrud from "./pages/AkunCrud";
import Home from "./pages/Home";
import Login from "./pages/Login";
import "./App.css";

const SESSION_KEY = "roomflow-user";

function readSession() {
  try {
    const user = JSON.parse(sessionStorage.getItem(SESSION_KEY));
    return ["admin", "guru", "siswa"].includes(user?.role) ? user : null;
  } catch {
    return null;
  }
}

function App() {
  const [user, setUser] = useState(readSession);
  const homePath = user?.role === "admin" ? "/admin" : "/";

  function handleLogin(account) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(account));
    setUser(account);
  }

  function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to={homePath} replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />
        <Route
          path="/"
          element={
            !user ? (
              <Navigate to="/login" replace />
            ) : user.role === "admin" ? (
              <Navigate to="/admin" replace />
            ) : (
              <Home user={user} onLogout={handleLogout} />
            )
          }
        />
        <Route
          path="/admin"
          element={
            !user ? (
              <Navigate to="/login" replace />
            ) : user.role === "admin" ? (
              <AdminDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/admin/akun"
          element={
            !user ? (
              <Navigate to="/login" replace />
            ) : user.role === "admin" ? (
              <AkunCrud user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to={homePath} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
