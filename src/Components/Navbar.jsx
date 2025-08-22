// src/components/Navbar.jsx
import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../Store/Slice/authSlice";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#2a9b42" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          onClick={() => navigate("/dashboard")}
          variant="h6"
          sx={{ cursor: "pointer", fontWeight: "bold" }}
        >
          Dashboard
        </Typography>

        <Box>
          {!user ? (
            <>
              <Button
                component={Link}
                to="/"
                sx={{
                  color: "white",
                  mr: 2,
                  borderRadius: "20px",
                  "&:hover": { backgroundColor: "#24913a" },
                }}
              >
                Signup
              </Button>
              <Button
                component={Link}
                to="/login"
                sx={{
                  color: "white",
                  borderRadius: "20px",
                  "&:hover": { backgroundColor: "#24913a" },
                }}
              >
                Login
              </Button>
            </>
          ) : (
            <>
              <Button
                component={Link}
                to="/dashboard"
                sx={{
                  color: "white",
                  mr: 2,
                  borderRadius: "20px",
                  "&:hover": { backgroundColor: "#24913a" },
                }}
              >
                Dashboard
              </Button>
              <Button
                onClick={handleLogout}
                sx={{
                  color: "white",
                  borderRadius: "20px",
                  "&:hover": { backgroundColor: "#24913a" },
                }}
              >
                Logout
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
