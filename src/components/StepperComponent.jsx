import React, { useState } from "react";

import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField"; // mui text field
import { Container } from "@mui/material";
import Swal from "sweetalert2";
import { addResume } from "../Services/AllApi";
Swal;

const StepperComponent = ({ setResumeData, resumeData }) => {
  const [skillInput, setSkillInput] = useState("");
  const [skillArray, setSkillArray] = useState([]);
  console.log(skillArray);
  const [skills, setSkills] = useState([
    "React",
    "Node",
    "Express",
    "Angular",
    "MongoDB",
  ]);

  const createResume = async () => {
    

    if (
      resumeData.fullName == "" ||
      resumeData.jobTitle == "" ||
      resumeData.location == "" ||
      resumeData.email == "" ||
      resumeData.phoneNumber == "" ||
      resumeData.gitHub == "" ||
      resumeData.linkedIn == "" ||
      resumeData.portFolio == "" ||
      resumeData.courseName == "" ||
      resumeData.collegeName == "" ||
      resumeData.university == "" ||
      resumeData.yearOfPassout == "" ||
      resumeData.jobOfWork == "" ||
      resumeData.companyName == "" ||
      resumeData.locationOfWork == "" ||
      resumeData.durationOfWork == "" ||
      resumeData.summary == "" ||
      resumeData.skills == []
    ) {
        Swal.fire({
              title: "error",
              text: "Please fill this",
              icon: "error",
            });
    } else {
  Swal.fire({
              title: "done",
              text: "done",
              icon: "success",
            });

      let apiResponse = await addResume(resumeData);
      console.log("Try resume", resumeData, apiResponse);
    }
  };

  const pushSkill = (skill) => {
    if (resumeData.skills.includes(skill)) {
      alert("already exists");
    } else {
      //   setSkillArray([...skillArray, skill]);
      setResumeData({ ...resumeData, skills: [...resumeData.skills, skill] });
    }
  };

  const steps = [
    "Basic Information",
    "Contact Details",
    "Education Details",
    "Work Experience",
    "Skills &Certificates",
    "Review & Submitt",
  ];

  const [activeStep, setActiveStep] = React.useState(0);

  const isStepOptional = (step) => {
    return step === 1;
  };

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const renderForm = (currentStep) => {
    switch (currentStep) {
      case 0:
        return (
          <div>
            <Typography variant="h4"> Personal Details</Typography>
            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, fullName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="fName"
                label="Full Name"
                variant="standard"
                value={resumeData.fullName}
              />

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, jobTitle: e.target.value })
                }
                sx={{ width: "100%" }}
                id="jobTitle"
                label="Job Title"
                variant="standard"
                value={resumeData.jobTitle}
              />

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, location: e.target.value })
                }
                sx={{ width: "100%" }}
                id="jobLocation"
                label="Job Location"
                variant="standard"
                value={resumeData.location}
              />
            </Box>
          </div>
        );

      case 1:
        return (
          <div>
            <Box>
              <Typography variant="h4">Contact details</Typography>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, email: e.target.value })
                }
                sx={{ width: "100%" }}
                id="eMail"
                label="Email"
                variant="standard"
                value={resumeData.email}
              />

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, gitHub: e.target.value })
                }
                sx={{ width: "100%" }}
                id="gitHub"
                label="Github"
                variant="standard"
                value={resumeData.gitHub}
              />

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, phoneNumber: e.target.value })
                }
                sx={{ width: "100%" }}
                id="phnNumber"
                label="Phone Number"
                variant="standard"
                value={resumeData.phoneNumber}
              />

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, linkedIn: e.target.value })
                }
                sx={{ width: "100%" }}
                id="linkedLn"
                label="Linkedln"
                variant="standard"
                value={resumeData.linkedIn}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, portFolio: e.target.value })
                }
                sx={{ width: "100%" }}
                id="portFolio"
                label="Portfolio"
                variant="standard"
                value={resumeData.portFolio}
              />
            </Box>
          </div>
        );

      case 2:
        return (
          <div>
            <Typography variant="h4">Education Details</Typography>

            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, courseName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="courseName"
                label="Course Name"
                variant="standard"
                value={resumeData.courseName}
              />

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, collegeName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="collegeName"
                label="College Name"
                variant="standard"
                value={resumeData.collegeName}
              />

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, university: e.target.value })
                }
                sx={{ width: "100%" }}
                id="uniVersity"
                label="University"
                variant="standard"
                value={resumeData.university}
              />

              <TextField
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    yearOfPassout: e.target.value,
                  })
                }
                sx={{ width: "100%" }}
                id="yearOfPassout"
                label="Year of Passout"
                variant="standard"
                value={resumeData.yearOfPassout}
              />
            </Box>
          </div>
        );

      case 3:
        return (
          <div>
            <Typography variant="h4">Work Experience</Typography>

            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, jobOfWork: e.target.value })
                }
                sx={{ width: "100%" }}
                id="Job or Internship"
                label="Joborinternship"
                variant="standard"
                value={resumeData.jobOfWork}
              ></TextField>

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, companyName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="companyName"
                label="Company Name"
                variant="standard"
                value={resumeData.companyName}
              ></TextField>

              <TextField
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    locationOfWork: e.target.value,
                  })
                }
                sx={{ width: "100%" }}
                id="companyLocation"
                label="Location"
                variant="standard"
                value={resumeData.locationOfWork}
              ></TextField>

              <TextField
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    durationOfWork: e.target.value,
                  })
                }
                sx={{ width: "100%" }}
                id="duration"
                label="Duration"
                variant="standard"
                value={resumeData.durationOfWork}
              ></TextField>
            </Box>
          </div>
        );
      case 4:
        return (
          <div>
            <Typography variant="h4"> Skills</Typography>

            <TextField
              onChange={(e) => setSkillInput(e.target.value)}
              sx={{ width: "100%", marginBottom: "10px" }}
              id="addskill"
              label="Add Skill"
              variant="standard"
            ></TextField>

            <Button onClick={() => pushSkill(skillInput)} variant="contained">
              Add
            </Button>

            <Typography variant="h5"> Suggestions :</Typography>

            <Box>
              {skills.map((eachSkill, index) => (
                <Button
                  onClick={() => pushSkill(eachSkill)}
                  sx={{ marginRight: "5px" }}
                  key={index}
                  variant="outlined"
                >
                  {eachSkill}
                </Button>
              ))}
            </Box>
          </div>
        );

      case 5:
        return (
          <div>
            <Typography variant="h4"> Professional Summary</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, summary: e.target.value })
              }
              multiline
              maxRows={10}
              sx={{ width: "100%", marginBottom: "10px", marginTop: "10px" }}
              id="addskill"
              label="Write a short summary of yourself"
              defaultValue="i'm Passionate full stack developer with hands-on experience in React ,Node..."
              variant="standard"
              value={resumeData.summary}
            />
          </div>
        );

      default:
        break;
    }
  };

  return (
    <Container maxWidth="md">
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};

          return (
            <Step key={label} {...stepProps}>
              <StepLabel sx={{ fontSize: "0.5rem" }} {...labelProps}>
                {label}
              </StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>

          <h5> {renderForm(activeStep)}</h5>

          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            {activeStep === steps.length - 1 ? (
              <Button onClick={createResume}> Finish</Button>
            ) : (
              <Button onClick={handleNext}> Next</Button>
            )}
          </Box>
        </React.Fragment>
      )}
    </Container>
  );
};

export default StepperComponent;
