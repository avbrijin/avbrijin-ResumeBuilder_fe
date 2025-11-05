import { useState } from "react";

import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import MakeResume from "./pages/MakeResume";
import Header from "./components/Header";
import Pnf from "./pages/Pnf";
import History from "./pages/History";
import Form from "./pages/Form";


function App() {
  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/make" element={<MakeResume />}></Route>
        <Route path="/history" element={<History/>}/>
        <Route path="/form" element={<Form/>}></Route>
        {/* <Route path="/*" element={<Pnf/>}/> */}
      </Routes>
      
    </>
  );
}

export default App;
