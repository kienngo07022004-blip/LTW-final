import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { getUserInfo } from "../../utils/AuthContext";
import "./styles.css";
function TopBar({ handleAuth }) {
  const [loginName, setLoginName] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const user = getUserInfo();
    if (user && user.login_name) {
      setLoginName(user.login_name);
    } else {
      setLoginName("");
    }
  }, [token]);
  const handleLogout = () => {
    localStorage.removeItem("token");
    setLoginName("");
    handleAuth();
    navigate("/");
  };
  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h5" color="inherit">
          NgoManhKien-B22DCAT158
        </Typography>
        
        {token && loginName ? (
          <div style={{display: "flex", alignItems: "center", gap: "15px"}}>
            <Typography variant="h5" color="inherit">
              Hi {loginName}
            </Typography>
            <Link to="/add-photo" className="topbar-button">
              Add Photo
            </Link>
            <button onClick={handleLogout} className="topbar-button">
                Logout
            </button>
            
          </div>
        ) : (
          <Typography variant="h5" color="inherit">
            Please Login
          </Typography>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
