import React from "react";
import SideBarComponent from "../Sidebar/sidebar.jsx";
import {
  CategoriesText,
  ContainerCategories,
  Div3,
  DivContent3,
  InputBox,
  Statictics3,
} from "./categories.js";
import FolderIcon from "@mui/icons-material/Folder";
import ImageIcon from "@mui/icons-material/BrokenImageOutlined";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.white,
    color: theme.palette.common.black,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Real estate", "🌅 img", "7 subcategories", "Oct27, 2025", "🗑️"),
  createData("Vehicles", "🌅 img", "2 subcategories", "Oct27, 2025", "🗑️"),
  createData("Shopping", "🌌 img", "2 subcategories", "Oct27, 2025", "🗑️"),
  createData("Spare parts", "🌃 img", "0 subcategories", "Oct27, 2025", "🗑️"),
  createData("Services", "🌇 img", "3 subcategories", "Oct27, 2025", "🗑️"),
];

const CategoriesComponent = () => {
  return (
    <div>
      <SideBarComponent title="Categories" />
      <ContainerCategories>
        <CategoriesText>
          <h1>Categories</h1>
          <p>Manage product categories and subcategories</p>
        </CategoriesText>
        <Statictics3>
          <Div3>
            <DivContent3>
              <p>Total categories</p>
              <strong>8</strong>
            </DivContent3>
            <FolderIcon style={{ color: "blue" }} />
          </Div3>
          <Div3>
            <DivContent3>
              <p>Total subcategories</p>
              <strong>60</strong>
            </DivContent3>
            <FolderIcon style={{ color: "green" }} />
          </Div3>
          <Div3>
            <DivContent3>
              <p>With images</p>
              <strong>8</strong>
            </DivContent3>
            <ImageIcon style={{ color: "#b40fec" }} />
          </Div3>
        </Statictics3>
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
          <Table sx={{ minWidth: 800 }} aria-label="customized table">
            <TableHead>
              <TableRow>
                <StyledTableCell>Category</StyledTableCell>
                <StyledTableCell align="right">Image</StyledTableCell>
                <StyledTableCell align="right">Subcategories </StyledTableCell>
                <StyledTableCell align="right">Actions</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <StyledTableRow key={row.name}>
                  <StyledTableCell component="th" scope="row">
                    {row.name}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    {row.calories}
                  </StyledTableCell>
                  <StyledTableCell align="right">{row.fat}</StyledTableCell>
                  <StyledTableCell align="right">{row.carbs}</StyledTableCell>
                  <StyledTableCell align="right">{row.protein}</StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </ContainerCategories>
    </div>
  );
};

export default CategoriesComponent;
