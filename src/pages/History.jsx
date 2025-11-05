import React, { useEffect, useState } from "react";

import { deleteResume, getResume } from "../Services/AllApi";
import Swal from "sweetalert2";
import { Col, Row } from "react-bootstrap";
import Preview from "../components/Preview";
import { MdDeleteForever } from "react-icons/md";
import EditComponent from "../components/EditComponent";

const History = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadResume();
  }, []);

  const loadResume = async () => {
    let apiResponse = await getResume();
    console.log(apiResponse);
    if (apiResponse.status == 200) {
      setData(apiResponse.data);
    } else {
      Swal.fire({
        title: "error",
        text: "something went wrong",
        icon: "error",
      });
    }
  };

  const onDeleteClick = async (id) => {
    let apiResponse = await deleteResume(id);

    if (apiResponse.status == 200) {
      Swal.fire({
        title: "successfully deleted",
        text: "deleted",
        icon: "success",
      });
      loadResume();
    } else {
      Swal.fire({
        title: "error",
        text: "eror",
        icon: "error",
      });
    }
  };
  return (
    <div>
      <h1 className="text-center mt-5">History Page</h1>

      {data.length > 0 ? (
        <Row>
          {data.map((eachResume, index) => (
            <Col md={12} key={index}>
              <div className="d-flex justify-content-end me-5 ">
                {" "}
                <MdDeleteForever
                  onClick={() => onDeleteClick(eachResume.id)}
                  className="text-danger fs-1 "
                />
                <EditComponent resumeData={eachResume} />
              </div>{" "}
              <Preview resumeData={eachResume} />{" "}
            </Col>
          ))}
        </Row>
      ) : (
        <h1>No history Found</h1>
      )}
    </div>
  );
};

export default History;
