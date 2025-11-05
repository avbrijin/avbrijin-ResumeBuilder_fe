import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { FaEdit } from "react-icons/fa";
import TextField from "@mui/material/TextField";
import { editResume } from "../Services/AllApi";
import Swal from "sweetalert2";



const EditComponent = ({ resumeData }) => {
  const [show, setShow] = useState(false);
 

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [skillInput, setSkillInput] = useState(resumeData);

  const [editData, setEditData] = useState(resumeData);
  const onAddSkill = () => {
    setEditData({ ...editData, skills: [...editData.skills, skillInput] });
  };
  

  const handleEdit = async () => {
    let apiResponse = await editResume(editData.id,editData);

    if (apiResponse.status == 200) {
      Swal.fire({
        title: "success",
        text: "successfully edited",
        icon: "success",
      });
    } else {
      Swal.fire({
        title: "error",
        text: "something went wrong",
        icon: "error",
      });
      loadResume()
      
    }
  };
  return (
    <>
      <FaEdit
        fontSize={35}
        className="ms-4"
        variant="primary"
        onClick={handleShow}
      />

      <Modal size="lg" show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col">
              <TextField
                value={editData.fullName}
                onChange={(e) =>
                  setEditData({ ...editData, fullName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="fName"
                label="Full Name"
                variant="standard"
              />

              <TextField
                value={editData.jobTitle}
                onChange={(e) =>
                  setEditData({ ...editData, jobTitle: e.target.value })
                }
                sx={{ width: "100%" }}
                id="jobTitle"
                label="Job Title"
                variant="standard"
              />

              <TextField
                value={editData.location}
                onChange={(e) =>
                  setEditData({ ...editData, location: e.target.value })
                }
                sx={{ width: "100%" }}
                id="jobLocation"
                label="Job Location"
                variant="standard"
              />
              <TextField
                value={editData.email}
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
                sx={{ width: "100%" }}
                id="eMail"
                label="Email"
                variant="standard"
              />
              <TextField
                value={editData.gitHub}
                onChange={(e) =>
                  setEditData({ ...editData, gitHub: e.target.value })
                }
                sx={{ width: "100%" }}
                id="gitHub"
                label="Github"
                variant="standard"
              />

              <TextField
                value={editData.phoneNumber}
                onChange={(e) =>
                  setEditData({ ...editData, phoneNumber: e.target.value })
                }
                sx={{ width: "100%" }}
                id="phnNumber"
                label="Phone Number"
                variant="standard"
              />
              <TextField
                value={editData.linkedIn}
                onChange={(e) =>
                  setEditData({ ...editData, linkedIn: e.target.value })
                }
                sx={{ width: "100%" }}
                id="linkedLn"
                label="Linkedln"
                variant="standard"
              />
              <TextField
                value={editData.portFolio}
                onChange={(e) =>
                  setEditData({ ...editData, portFolio: e.target.value })
                }
                sx={{ width: "100%" }}
                id="portFolio"
                label="Portfolio"
                variant="standard"
              />

              <TextField
                value={editData.courseName}
                onChange={(e) =>
                  setEditData({ ...editData, courseName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="courseName"
                label="Course Name"
                variant="standard"
              />

              <TextField
                value={editData.collegeName}
                onChange={(e) =>
                  setEditData({ ...editData, collegeName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="collegeName"
                label="College Name"
                variant="standard"
              />

              <TextField
                value={editData.university}
                onChange={(e) =>
                  setEditData({ ...editData, university: e.target.value })
                }
                sx={{ width: "100%" }}
                id="uniVersity"
                label="University"
                variant="standard"
              />

              <TextField
                value={editData.yearOfPassout}
                onChange={(e) =>
                  setEditData({ ...editData, yearOfPassout: e.target.value })
                }
                sx={{ width: "100%" }}
                id="yearOfPassout"
                label="Year of Passout"
                variant="standard"
              />
            </div>
            <div className="col">
              <TextField
                value={editData.jobOfWork}
                onChange={(e) =>
                  setEditData({ ...editData, jobOfWork: e.target.value })
                }
                sx={{ width: "100%" }}
                id="Job or Internship"
                label="Joborinternship"
                variant="standard"
              ></TextField>

              <TextField
                value={editData.companyName}
                onChange={(e) =>
                  setEditData({ ...editData, companyName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="companyName"
                label="Company Name"
                variant="standard"
              ></TextField>

              <TextField
                value={editData.locationOfWork}
                onChange={(e) =>
                  setEditData({ ...editData, locationOfWork: e.target.value })
                }
                sx={{ width: "100%" }}
                id="companyLocation"
                label="Location"
                variant="standard"
              ></TextField>

              <TextField
                value={editData.durationOfWork}
                onChange={(e) =>
                  setEditData({ ...editData, durationOfWork: e.target.value })
                }
                sx={{ width: "100%" }}
                id="duration"
                label="Duration"
                variant="standard"
              ></TextField>
              <TextField
                value={editData.summary}
                onChange={(e) =>
                  setEditData({ ...editData, summary: e.target.value })
                }
                multiline
                maxRows={10}
                sx={{ width: "100%", marginBottom: "10px", marginTop: "10px" }}
                id="addskill"
                label="summary"
                variant="standard"
              />

              <div>
                {/* to add the new skill */}
                <h6>skills</h6>
                <div className="d-flex gap-3">
                  {editData?.skills?.map((eachSkill,index) => (
                    <Button key={index}>{eachSkill}</Button>
                  ))}
                </div>
                <div className="d-flex">
                  <TextField
                    onChange={(e) => setSkillInput(e.target.value)}
                    sx={{ width: "50%" }}
                    id="skill"
                    label="skill"
                    variant="standard"
                  ></TextField>

                  <Button onClick={onAddSkill} variant="contained">
                    add skill
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleEdit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default EditComponent;
