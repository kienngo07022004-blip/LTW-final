import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Button,
  TextField,
  Typography,
  Container,
  Box,
  Grid,
} from "@mui/material";

export default function LoginRegister({ handleAuthChange }) {
  const [login_name, setLoginName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [occupation, setOccupation] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    if (!login_name || !password) {
      setError("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu!");
      return;
    }
    setError("");
    try {
      const response = await fetch(
        "https://twk42d-8081.csb.app/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ login_name, password }),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Đăng nhập thất bại. Vui lòng kiểm tra lại!");
        return;
      }
      localStorage.setItem("token", data.token);
      navigate("/");
      handleAuthChange();
    } catch (err) {
      setError("Lỗi máy chủ! Vui lòng thử lại sau.");
    }
  };
  const handleRegister = async (event) => {
    event.preventDefault();
    if (
      !login_name ||
      !password ||
      !confirmPassword ||
      !first_name ||
      !last_name ||
      !location ||
      !description ||
      !occupation
    ) {
      setError("Xin vui lòng điền đầy đủ thông tin!");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords không khớp!");
      return;
    }
    setError("");
    setSuccess("");
    try {
      const response = await fetch(
        "https://twk42d-8081.csb.app/api/user",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            login_name,
            password,
            first_name,
            last_name,
            location,
            description,
            occupation,
          }),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Đăng ký thất bại. Vui lòng thử lại!");
        return;
      }
      setSuccess("Đăng ký thành công!");
      setIsRegister(false);
    } catch (err) {
      setError("Server đã xảy ra lỗi! Vui lòng thử lại sau.");
    }
  };
  return (
    <Container maxWidth="sm" style={{ marginTop: "2rem" }}>
      <Typography variant="h4" gutterBottom>
        {isRegister ? "Đăng ký" : "Đăng nhập"}
      </Typography>
      {(error || success) && (
        <Alert
          severity={success ? "success" : "error"}
          style={{ marginBottom: "1rem" }}
        >
          {error || success}
        </Alert>
      )}
      <form>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={isRegister ? 6 : 12}>
            <TextField
              label="Tên đăng nhập"
              variant="outlined"
              fullWidth
              margin="normal"
              value={login_name}
              onChange={(e) => setLoginName(e.target.value)}
            />
          </Grid>
          {isRegister && (
            <>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Họ"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  value={last_name}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Tên"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  value={first_name}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Địa chỉ"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Mô tả"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Nghề nghiệp"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                />
              </Grid>
            </>
          )}
          <Grid item xs={12} sm={isRegister ? 6 : 12}>
            <TextField
              label="Mật khẩu"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Grid>

          {isRegister && (
            <Grid item xs={12} sm={6}>
              <TextField
                label="Xác nhận mật khẩu"
                type="password"
                variant="outlined"
                fullWidth
                margin="normal"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </Grid>
          )}
        </Grid>
        {isRegister ? (
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleRegister}
            style={{ marginTop: "1rem" }}
          >
            Đăng ký
          </Button>
        ) : (
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleLogin}
            style={{ marginTop: "1rem" }}
          >
            Đăng nhập
          </Button>
        )}
        <Box mt={2}>
          <Button color="primary" onClick={() => setIsRegister(!isRegister)}>
            {isRegister
              ? "Đã có tài khoản? Đăng nhập"
              : "Chưa có tài khoản? Đăng ký"}
          </Button>
        </Box>
      </form>
    </Container>
  );
}
