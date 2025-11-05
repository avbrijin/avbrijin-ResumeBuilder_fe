import React from "react";

import AppBar from "@mui/material/AppBar"; //nav bar
import Box from "@mui/material/Box"; // div polthe
import Toolbar from "@mui/material/Toolbar"; // tool polthe icon 3 vara ollath
import Typography from "@mui/material/Typography"; // content nu kodukkn ulla style tag name variant=h5 angane kodukkenm
import Button from "@mui/material/Button"; //material ui de button
import Tooltip from "@mui/material/Tooltip";

import { CiMenuBurger } from "react-icons/ci";

import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <CiMenuBurger />
            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 2, ml: 3 }}
            >
              Resume Builder
            </Typography>
            <Tooltip
              title="A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews."
              placement="bottom-start"
            >
              <Button color="inherit">About Us</Button>
            </Tooltip>
            <Link style={{ color: "white" }} to="/history">
              <Button color="inherit" variant="outlined">
                History
              </Button>
            </Link>
          </Toolbar>
        </AppBar>
      </Box>
    </div>
  );
};

export default Header;
