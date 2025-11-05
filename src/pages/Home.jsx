import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import MakeResume from "./MakeResume";
import Footer from "../components/Footer";
import { CiMail } from "react-icons/ci";

const Home = () => {
  return (
    <div>
      <div className="mainImage">
        <div className="content-bg">
          <h1 style={{ fontSize: "25px" }}> Designed to get hired.</h1>

          <p>
            Your skills, your story, your next job —
            <br />
            all in one.
          </p>

          <Link to="/make">
            {" "}
            <button className="btn-make-resume"> MAKE YOUR RESUME </button>
          </Link>
        </div>
      </div>
      <h1 className="text-center">Tools</h1>
      <div className="container  d-flex justify-content-between align-items-center ">
        <div>
          <h5>Resume</h5>
          <p>Create unlimited new resumes and easily edit them afterwards.</p>

          <h5>Cover Letters</h5>
          <p>Easily write professional cover letters.</p>

          <h5>Jobs</h5>
          <p>Automatically receive new and relevant job postings.</p>

          <h5>Applications</h5>
          <p>
            Effortlessly manage and track your job applications in an organized
            manner.
          </p>
        </div>
        <div>
          <img
            className="tools-image"
            src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png"
            alt=""
          />
        </div>
      </div>

      <div className="bg-2"></div>
      <h1 className="text-center">Testimony</h1>
      <div className=" d-flex justify-content-around align-items-center container ">
        <div>
          <h5>Trusted by professionals worldwide.</h5>
          <p>
            At LiveCareer, we don't just help you create résumés — we help you
            land the job. Whether you're a seasoned professional or just
            starting out, our tools are designed to get results. In fact, users
            who used LiveCareer reported getting hired an average of 48 days
            faster. Join thousands of job-seekers who’ve fast-tracked their
            careers with a résumé that truly stands out.
          </p>
        </div>
        <div className="row gap-2">
          <div className="row container">
            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>
          </div>
          <div className="row container">
            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>
          </div>
          <div className="row container ">
            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>
          </div>
          <div className="row container ">
            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>

            <div className="col-3">
              {" "}
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Home;
