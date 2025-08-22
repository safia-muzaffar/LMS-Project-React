// src/pages/Dashboard.jsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../Store/Slice/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CustomDrawer from "../Screen/Drawer";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    toast.info("Logged out successfully 👋");
    navigate("/login");
  };

  return (

    <>
    <CustomDrawer/>
  
          </>
  );
};

export default Dashboard;
