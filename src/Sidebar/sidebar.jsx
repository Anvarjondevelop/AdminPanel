import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

import DashboardIcon from "@mui/icons-material/DashboardOutlined";
import PeopleIcon from "@mui/icons-material/SupervisorAccount";
import ProductsIcon from "@mui/icons-material/Bento";
import CategoryIcon from "@mui/icons-material/CategoryOutlined";
import AdminsIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import SettingsIcon from "@mui/icons-material/SettingsApplicationsOutlined";
import { Avatar, Chip, MenuItem, Select } from "@mui/material";
import { NavWrapper } from "../Dashboard/dashboard.style";
import { People } from "@mui/icons-material";
import { HeaderWrap } from "./sidebar";
import { Link, Outlet } from "react-router";

const menuItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Customers", path: "/customers" },
  { label: "Products", path: "/products" },
  { label: "Categories", path: "/categories" },
  { label: "Admins", path: "/admins" },
  { label: "Settings", path: "/settings" },
];

const people = [{ name: "Admin 1" }, { name: "Admin 2" }];

const colors = { PM: "success", Engineer: "primary", Designer: "warning" };

const icons = [
  <DashboardIcon />,
  <PeopleIcon />,
  <ProductsIcon />,
  <CategoryIcon />,
  <AdminsIcon />,
  <SettingsIcon />,
];

const drawerWidth = 240;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    variants: [
      {
        props: ({ open }) => open,
        style: {
          transition: theme.transitions.create("margin", {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          marginLeft: 0,
        },
      },
    ],
  })
);

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: `${drawerWidth}px`,
        transition: theme.transitions.create(["margin", "width"], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

const SideBarComponent = ({ title }) => {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[
              {
                mr: 2,
              },
              open && { display: "none" },
            ]}
          >
            <MenuIcon />
          </IconButton>

          <NavWrapper>
            <Typography variant="h6" noWrap component="div">
              {title} {""}
            </Typography>
            <div>
              <select>
                <option>🇺🇸 English</option>
                <option>🇰🇷 Korea</option>
                <option>🇺🇿 Uzbek</option>
              </select>

              <Select
                defaultValue="Admin 1"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                sx={{ minWidth: 100, height: 30 }}
              >
                {people.map((data, index) => (
                  <MenuItem
                    key={data.name}
                    value={data.name}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Avatar
                      src={`/static/images/avatar/${index + 1}.jpg`}
                      sx={{
                        mr: 1,
                        width: 20,
                        height: 20,
                        marginLeft: 1,
                        marginTop: 0.3,
                      }}
                    />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography>{data.name}</Typography>
                      <Typography variant="body2">{data.status}</Typography>
                    </Box>
                    {data.role && (
                      <Chip
                        label={data.role}
                        size="small"
                        color={colors[data.role]}
                      />
                    )}
                  </MenuItem>
                ))}
              </Select>
            </div>
          </NavWrapper>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          <HeaderWrap>
            <h4>Souq Mubasher</h4>
            <p>Admin panel</p>
          </HeaderWrap>

          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "ltr" ? (
              <ChevronLeftIcon />
            ) : (
              <ChevronRightIcon />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          {menuItems.map((item, index) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton component={Link} to={item.path}>
                <ListItemIcon>{icons[index]}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider />
      </Drawer>
      <Main open={open}>
        <DrawerHeader />
      </Main>
    </Box>
  );
};
export default SideBarComponent;
