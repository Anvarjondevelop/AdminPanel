import React from "react";
import SideBarComponent from "../Sidebar/sidebar.jsx";
import {
  ContainerProducts,
  Div2,
  DivContent2,
  InputBox,
  ProductsText,
  Statictics2,
} from "./products.js";

import PeopleIcon from "@mui/icons-material/PeopleAltOutlined";
import ActiveIcon from "@mui/icons-material/HowToRegOutlined";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useDemoData } from "@mui/x-data-grid-generator";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("🏠 Hovli", "", "", "Oct25 2025", ":"),
  createData("🏠 Hovli", 2000, "syp", "Oct25 2025", ":"),
  createData("🏠 Hovli", 2000, "syp", "Oct25 2025", ":"),
];

const ProductsComponent = () => {
  const { data } = useDemoData({
    dataSet: "actions",
    rowLength: 3,
    maxColumns: 5,
  });
  return (
    <div>
      <SideBarComponent title="Products" />
      <ContainerProducts>
        <ProductsText>
          <h1>Products</h1>
          <p>Manage your product listings</p>
        </ProductsText>
        <Statictics2>
          <Div2>
            <DivContent2>
              <p>Total customers</p>
              <strong>0</strong>
            </DivContent2>
            <PeopleIcon />
          </Div2>
          <Div2>
            <DivContent2>
              <p>Acrive</p>
              <strong>3</strong>
            </DivContent2>
            <ActiveIcon />
          </Div2>
          <Div2>
            <DivContent2>
              <p>Pending</p>
              <strong>4</strong>
            </DivContent2>
            <AccessTimeIcon />
          </Div2>
          <Div2>
            <DivContent2>
              <p>Sold</p>
              <strong>2</strong>
            </DivContent2>
            <AttachMoneyIcon />
          </Div2>
        </Statictics2>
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

        <TableContainer component={Paper} style={{ marginTop: "30px" }}>
          <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
            <TableHead>
              <TableRow>
                <TableCell> Product</TableCell>
                <TableCell align="right">Price</TableCell>
                <TableCell align="right">Currency</TableCell>
                <TableCell align="right">Posted</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow
                  key={row.name}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {row.name}
                  </TableCell>
                  <TableCell align="right">{row.calories}</TableCell>
                  <TableCell align="right">{row.fat}</TableCell>
                  <TableCell align="right">{row.carbs}</TableCell>
                  <TableCell align="right">{row.protein}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </ContainerProducts>
    </div>
  );
};

export default ProductsComponent;
