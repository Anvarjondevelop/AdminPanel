import React, { useState } from "react";
import SideBarComponent from "../Sidebar/sidebar"; // to‘g‘ri yo‘l
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Box sx={{ display: "flex" }}>
      <SideBarComponent open={sidebarOpen} setOpen={setSidebarOpen} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          transition: "margin 0.3s",
          marginLeft: sidebarOpen ? "240px" : "0", // sidebar width
          p: 3,
        }}
      >
        <Outlet /> {/* Bu yerga sahifalar yuklanadi */}
      </Box>
    </Box>
  );
};

export default Layout;
