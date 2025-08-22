// src/Screen/Drawer.jsx
import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  IconButton,
  AppBar,
  Toolbar,
  Typography,
  ListItemIcon,
  Divider,
  Box,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import LogoutIcon from "@mui/icons-material/Logout";

import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { logoutUser } from "../Store/Slice/authSlice";

// Icons
import SchoolIcon from "@mui/icons-material/School";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import TransferWithinAStationIcon from "@mui/icons-material/TransferWithinAStation";
import ClassIcon from "@mui/icons-material/Class";
import BookIcon from "@mui/icons-material/Book";
import AssignmentIcon from "@mui/icons-material/Assignment";
import DescriptionIcon from "@mui/icons-material/Description";
import PaidIcon from "@mui/icons-material/Paid";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import EventNoteIcon from "@mui/icons-material/EventNote";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const CustomDrawer = () => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const toggleDropdown = (menu) => {
    setDropdownOpen((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    toast.info("Logged out successfully 👋");
    navigate("/login");
    setOpenDrawer(false);
  };

  const menuItems = [
    {
      title: "Students",
      icon: SchoolIcon,
      subtitles: [
        { text: "Add Student", icon: PersonIcon,path:"/std/add" },
        { text: "List Students", icon: PeopleIcon, path:"/std/list" },
      

      ],
    },
    {
      title: "Teachers",
      icon: TransferWithinAStationIcon,
      subtitles: [
        { text: "Add Teacher", icon: PersonIcon ,path:"/teacher/add" },
        { text: "List Teachers", icon: PeopleIcon ,path:"/teacher/list"},
      ],
    },
    {
      title: "Classes",
      icon: ClassIcon,
      subtitles: [
        { text: "Add Class", icon: ClassIcon,path:"/class/add" },
        { text: "List Classes", icon: ClassIcon,path:"/class/list" },
      ],
    },
    {
      title: "Subjects",
      icon: BookIcon,
      subtitles: [
        { text: "Add Subject", icon: BookIcon,path:"/sub/add" },
        { text: "List Subjects", icon: BookIcon,path:"/sub/list" },
      ],
    },
    {
      title: "Syllabus",
      icon: AssignmentIcon,
      subtitles: [
        { text: "Add Syllabus", icon: AssignmentIcon,path:"/syllabus/add" },
        { text: "List Syllabus", icon: AssignmentIcon,path:"/syllabus/list" },
      ],
    },
    {
      title: "Result",
      icon: DescriptionIcon,
      subtitles: [
        { text: "Schedule Exam", icon: EventNoteIcon ,path:"/examschedule" },
        { text: "Exam Detailed", icon: EventNoteIcon ,path:"/exam/detail" },
        { text: "Results Add", icon: EmojiEventsIcon,path:"/result/add" },
        { text: "Results List", icon: EmojiEventsIcon, path:"/result/list" },

      ],
    },
    {
      title: "Fees",
      icon: PaidIcon,
      subtitles: [
        { text: "Fee Structure", icon: ReceiptLongIcon ,path:"/fee/stru" },
        { text: "Fee Voucher", icon: ReceiptLongIcon, path:"/fee/voucher"},
        { text: "Fee Submission", icon: ReceiptLongIcon, path:"/fee/submission"},
      ],
    },
    {
      title: "Attendance",
      icon: HowToRegIcon,
      subtitles: [
        { text: "Mark Attendance", icon: EventNoteIcon,path:"/attendence/form" },
        { text: "Attendance Report", icon: DescriptionIcon,path:"/attendence/list" },
      ],
    },
  ];

  return (
    <>
      {/* AppBar with Dashboard + Logout on right */}
      <AppBar position="static" sx={{ backgroundColor: "#2a9b42" }}>
        <Toolbar>
          {/* Drawer toggle button */}
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setOpenDrawer(true)}
          >
            <MenuIcon />
          </IconButton>

          {/* Dashboard title */}
          <Typography variant="h5" sx={{ flexGrow: 1, marginLeft: "20px" }}>
            Dashboard
          </Typography>

          {/* Logout button on right side */}
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Drawer content */}
      <Drawer anchor="left" open={openDrawer} onClose={() => setOpenDrawer(false)}>
        <Box sx={{ width: 270 }}>
          <List>
            {menuItems.map((menu, index) => (
              <React.Fragment key={index}>
                <ListItemButton onClick={() => toggleDropdown(menu.title)}>
                  <ListItemIcon>{<menu.icon />}</ListItemIcon>
                  <ListItemText primary={menu.title} />
                  {dropdownOpen[menu.title] ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
                <Collapse in={dropdownOpen[menu.title]} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {menu.subtitles.map((subtitle, subIndex) => (
                      <ListItemButton key={subIndex} component={Link} to={subtitle.path} sx={{ pl: 6 }}>
                        <ListItemIcon>{<subtitle.icon />}</ListItemIcon>
                        <ListItemText primary={subtitle.text} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              </React.Fragment>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default CustomDrawer;
