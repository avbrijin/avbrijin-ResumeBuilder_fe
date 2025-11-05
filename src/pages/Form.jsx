import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import Preview from "../components/Preview";
import StepperComponent from "../components/StepperComponent";
useState;
const Form = () => {
  const [resumeData, setResumeData] = useState({
    fullName: "",
    jobTitle: "",
    location: "",
    email: "",
    phoneNumber: "",
    gitHub: "",
    linkedIn: "",
    portFolio: "",
    courseName: "",
    collegeName: "",
    university: "",
    yearOfPassout: "",
    jobOfWork: "",
    companyName: "",
    locationOfWork: "",
    durationOfWork: "",
    summary: "",
    skills: [],
  });
  return (
    <div className="row">
      <Row>
        <Col lg={6} sm={12}>
          <StepperComponent
            setResumeData={setResumeData}
            resumeData={resumeData}
          />
        </Col>
        <Col lg={6} sm={12}>
          <Preview resumeData={resumeData} />
        </Col>
      </Row>
    </div>
  );
};

export default Form;
