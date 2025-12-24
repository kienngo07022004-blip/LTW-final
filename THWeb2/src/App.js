import "./App.css";
import React, { useState } from "react";
import { Grid, Paper } from "@mui/material";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { isAuth } from "./utils/AuthContext";
import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginRegister from "./components/LoginRegister";
import AddPhoto from "./components/AddPhoto"
const App = () => {
  // const [advancedFeatures, setAdvancedFeatures] = useState(false);
  const [isLogged, setIsLogged] = useState(isAuth());
  const handleAuthChange = () => {
    setIsLogged(isAuth());
  };
  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar handleAuth={handleAuthChange} />
          </Grid>
          <div className="main-topbar-buffer" />
          {isLogged && (
            <Grid item sm={3}>
              <Paper className="main-grid-item" >
                <UserList />
              </Paper>
            </Grid>
          )}
          <Grid item sm={isLogged ? 9 : 12}>
            <Paper className="main-grid-item" style={{ overflowY: "auto" }}>
              <Routes>
                <Route
                  path="/login"
                  element={
                    <LoginRegister handleAuthChange={handleAuthChange} />
                  }
                />
                <Route
                  path="/photos/:userId"
                  element={
                    <ProtectedRoute>
                      <UserPhotos />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/users"
                  element={
                    <ProtectedRoute>
                      <UserList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/users/:userId"
                  element={
                    <ProtectedRoute>
                      <UserDetail />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/add-photo"
                  element={
                    <ProtectedRoute>
                      <AddPhoto />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="*"
                  element={
                    <ProtectedRoute>
                      <Navigate to={isLogged ? "/" : "/login"} replace />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
};

export default App;
