import React from "react";
import Paper from "@mui/material/Paper";
import {
  Box,
  Button,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

const Preview = ({ resumeData }) => {
  return (
    <Container>
      <Paper sx={{ height: "600px" }} elevation={10}>
        <Typography variant="h4" align="center">
          {resumeData.fullName}
        </Typography>
       
  

        <Typography align="center"> {resumeData.jobTitle}</Typography>
        <Box align="center" sx={{ display: "flex ", justifyContent: "center" }}>
          {" "}
          <Typography align="center">{resumeData.location}||</Typography>
          <Typography align="center">{resumeData. email}||</Typography>
          <Typography align="center">{resumeData.phoneNumber}</Typography>
        </Box>

        <Box align="center">
          {" "}
          <a href="">
            <Typography color="blue" variant="" align="center">
             {resumeData.gitHub}|
            </Typography>
          </a>
          <a href="">
            <Typography color="blue" variant="" align="center">
              {resumeData.linkedIn}|
            </Typography>
          </a>
          <a href="">
            {" "}
            <Typography color="blue" variant="" align="center">
              {resumeData.portFolio}
            </Typography>
          </a>
        </Box>
        <Divider sx={{ marginTop: "50px" }}>
          {" "}
          <Typography align="center">Summary</Typography>
          
        </Divider>
         <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography variant="p">{resumeData.summary}</Typography>
         
        </Box>

        <Divider sx={{ marginTop: "50px" }}>
          {" "}
          <Typography align="center" variant="p">education</Typography>
        </Divider>

        
        <Box sx={{ display: "flex", justifyContent: "center" }}>
 <Typography variant="p">{resumeData.courseName}||</Typography>
          <Typography variant="p">{resumeData.yearOfPassout}||</Typography>
          <Typography variant="p">{resumeData.collegeName}||</Typography>
          <Typography variant="p">{resumeData.university}</Typography>
        </Box>
        <Divider sx={{ marginTop: "50px" }}>
          {" "}
          <Typography align="center">Professional Experience</Typography>
        </Divider>
        <Typography fontWeight={"700"} variant="h6" align="center">
          {resumeData.companyName}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography variant="p"> {resumeData.jobOfWork}||</Typography>
          <Typography variant="p">{resumeData.locationOfWork}||</Typography>
          <Typography variant="p">{resumeData.durationOfWork}</Typography>
        </Box>

        <Divider sx={{ marginTop: "50px" }}>
          {" "}
          <Typography align="center">Skills</Typography>
        </Divider>
        <Stack direction={"row"}>
          {" "}
          {resumeData?.skills?.map((eachSkill) => (
            <Button variant="outlined" color="inherit">{eachSkill}</Button>
          ))}
        </Stack>
      </Paper>
    </Container>
  );
};

export default Preview;
