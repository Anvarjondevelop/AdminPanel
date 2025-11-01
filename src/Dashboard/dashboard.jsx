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

import Select from "@mui/material/Select";

import Avatar from "@mui/material/Avatar";

import DashboardIcon from "@mui/icons-material/DashboardOutlined";
import PeopleIcon from "@mui/icons-material/SupervisorAccount";
import ProductsIcon from "@mui/icons-material/Bento";
import CategoryIcon from "@mui/icons-material/CategoryOutlined";
import AdminsIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import SettingsIcon from "@mui/icons-material/SettingsApplicationsOutlined";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCartOutlined";
import AirlineIcon from "@mui/icons-material/AirlineStopsOutlined";

import MenuItem from "@mui/material/MenuItem";
import Chip from "@mui/material/Chip";

import { LineChart } from "@mui/x-charts/LineChart";
import {
  BottomMainContext,
  Div,
  DivContent,
  HeaderWrap,
  MainLineContainer,
  MainText,
  MainWrapper,
  MainWrapperText,
  MainWrapperTopContext,
  NavWrapper,
  Statictics,
} from "./dashboard.style";

import IconPeople from "@mui/icons-material/PeopleAltOutlined";
import { Link } from "react-router";

const margin = { right: 24 };
const uData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
const xLabels = [
  "Page A",
  "Page B",
  "Page C",
  "Page D",
  "Page E",
  "Page F",
  "Page G",
];

const menuItems = [
  <Link to="/dashboard" style={{ textDecoration: "none", color: "inherit" }}>
    Dashboard
  </Link>,
  <Link to="/customers" style={{ textDecoration: "none", color: "inherit" }}>
    Customers
  </Link>,

  <Link to="/products" style={{ textDecoration: "none", color: "inherit" }}>
    Products"
  </Link>,

  <Link to="/categories" style={{ textDecoration: "none", color: "inherit" }}>
    Categories
  </Link>,
  <Link to="/admins" style={{ textDecoration: "none", color: "inherit" }}>
    Admins
  </Link>,
  <Link to="/settings" style={{ textDecoration: "none", color: "inherit" }}>
    Settings
  </Link>,
];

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

export default function DashboardComponent() {
  const people = [
    { name: "Admin 1" },
    { name: "Admin 2" },
    { name: "Admin 3" },
  ];

  const colors = {
    PM: "success",
    Engineer: "primary",
    Designer: "warning",
  };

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
            <Typography
              variant="h6"
              noWrap
              component="div"
              style={{ marginLeft: "" }}
            >
              DashBoard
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
          {menuItems.map((text, index) => (
            <ListItem key={text} disablePadding>
              <ListItemButton>
                <ListItemIcon>{icons[index]}</ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
      </Drawer>
      <Main open={open}>
        <DrawerHeader />
        <MainText>
          <h3 sx={{ marginBottom: 2 }}>Dashboard Overview</h3>
          <p sx={{ marginBottom: 2 }}>Welcome to your admin dashboard</p>
        </MainText>
        <MainLineContainer>
          <MainWrapper>
            <MainWrapperTopContext>
              <MainWrapperText>
                <h5>Customers</h5>
                <p>Customer growth analytics</p>
              </MainWrapperText>
              <IconPeople />
            </MainWrapperTopContext>
            <LineChart
              xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
              series={[
                {
                  data: [2, 5.5, 2, 8.5, 1.5, 5],
                },
              ]}
              height={200}
              width={250}
            />
            <BottomMainContext>
              <span>Positive trend</span>
              Apr-Sep 2025
            </BottomMainContext>
          </MainWrapper>
          <MainWrapper>
            <MainWrapperTopContext>
              <MainWrapperText>
                <h5>Customers</h5>
                <p>Customer growth analytics</p>
              </MainWrapperText>
              <IconPeople />
            </MainWrapperTopContext>
            <LineChart
              xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
              series={[
                {
                  data: [2, 5.5, 2, 8.5, 1.5, 5],
                },
              ]}
              height={200}
              width={250}
            />
            <BottomMainContext>
              <span>Positive trend</span>
              Apr-Sep 2025
            </BottomMainContext>
          </MainWrapper>
          <MainWrapper>
            <MainWrapperTopContext>
              <MainWrapperText>
                <h5>Customers</h5>
                <p>Customer growth analytics</p>
              </MainWrapperText>
              <IconPeople />
            </MainWrapperTopContext>
            <Box sx={{ width: "100%", height: 200 }}>
              <LineChart
                series={[
                  { data: pData, label: "pv" },
                  { data: uData, label: "uv" },
                ]}
                xAxis={[{ scaleType: "point", data: xLabels }]}
                yAxis={[{ width: 50 }]}
                margin={margin}
              />
            </Box>

            <BottomMainContext>
              <span>Positive trend</span>
              Apr-Sep 2025
            </BottomMainContext>
          </MainWrapper>
        </MainLineContainer>
        <Statictics>
          <Div style={{ backgroundColor: "#e4eefc" }}>
            <DivContent style={{ color: "#166ade" }}>
              <p>Total customers</p>
              <strong>1,210</strong>
            </DivContent>
            <PeopleIcon style={{ color: "#166ade" }} />
          </Div>
          <Div style={{ backgroundColor: "#e4f3e8" }}>
            <DivContent style={{ color: "#226b3a" }}>
              <p>Total Products</p>
              <strong>856</strong>
            </DivContent>
            <ProductsIcon />
          </Div>
          <Div style={{ backgroundColor: "#fffaef" }}>
            <DivContent style={{ color: "#c48c2d" }}>
              <p>Total Products</p>
              <strong>856</strong>
            </DivContent>
            <ShoppingCartIcon style={{ color: "#c48c2d" }} />
          </Div>
          <Div style={{ backgroundColor: "#e6deef" }}>
            <DivContent style={{ color: "#5d2dc4" }}>
              <p>Total Products</p>
              <strong>856</strong>
            </DivContent>
            <AirlineIcon style={{ color: "#5d2dc4" }} />
          </Div>
        </Statictics>
      </Main>
    </Box>
  );
}
