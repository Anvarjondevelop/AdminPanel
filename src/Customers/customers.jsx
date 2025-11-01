import React from "react";
import SideBarComponent from "../Sidebar/sidebar.jsx";
import { DataGrid } from "@mui/x-data-grid";
import { useDemoData } from "@mui/x-data-grid-generator";
import {
  ContainerCustom,
  CustomersText,
  Div1,
  DivContent1,
  InputBox,
  Statictics1,
} from "./customers.js";
import PeopleIcon from "@mui/icons-material/PeopleAltOutlined";
import ActiveIcon from "@mui/icons-material/HowToRegOutlined";
import PersonOffIcon from "@mui/icons-material/PersonOffOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUpOutlined";

const CustomersComponent = () => {
  const { data } = useDemoData({
    dataSet: "Customers",
    rowLength: 0,
    maxColumns: 4,
  });
  return (
    <div>
      <SideBarComponent title="Customers" />
      <ContainerCustom>
        <CustomersText>
          <h1>Cusmoters</h1>
          <p>Manage your customers account</p>
        </CustomersText>
        <Statictics1>
          <Div1>
            <DivContent1>
              <p>Total customers</p>
              <strong>0</strong>
            </DivContent1>
            <PeopleIcon />
          </Div1>
          <Div1>
            <DivContent1>
              <p>Acrive</p>
              <strong>3</strong>
            </DivContent1>
            <ActiveIcon />
          </Div1>
          <Div1>
            <DivContent1>
              <p>Inactive</p>
              <strong>1</strong>
            </DivContent1>
            <PersonOffIcon style={{ color: "red" }} />
          </Div1>
          <Div1>
            <DivContent1>
              <p>This month</p>
              <strong>+2</strong>
            </DivContent1>
            <TrendingUpIcon />
          </Div1>
        </Statictics1>
        <InputBox>
          <input
            style={{ width: "200px", height: "30px", padding: "5px" }}
            type="text"
            placeholder="Search curtomers"
          />
          <select
            name=""
            id=""
            style={{ height: "30px", width: "100px", padding: "5px" }}
          >
            <option value="">Categories</option>
          </select>
        </InputBox>

        <DataGrid
          style={{ height: 700, width: "100%", marginTop: 10 }}
          {...data}
          localeText={{
            toolbarQuickFilterPlaceholder: "Search commodities",
          }}
          showToolbar
        />
      </ContainerCustom>
    </div>
  );
};

export default CustomersComponent;
