import React from "react";
import SideBarComponent from "../Sidebar/sidebar.jsx";
import SettingsIcon from "@mui/icons-material/Settings";
import { styled } from "@mui/material/styles";
const Wrapper = styled("div")({
  width: "100%",
  height: "80vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "20px",
});

const RotatingIcon = styled(SettingsIcon)({
  fontSize: "100px",
  animation: "spin 3s linear infinite",
  "@keyframes spin": {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" },
  },
});

const Title = styled("h1")({
  fontSize: "40px",
  fontWeight: "bold",
  textTransform: "uppercase",
});

const AdminsComponent = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "50px",
        height: "100vh",
      }}
    >
      <SideBarComponent title="Admins" />
      <Wrapper>
        <RotatingIcon />
        <Title>This page is still under construction</Title>
      </Wrapper>
    </div>
  );
};

export default AdminsComponent;
