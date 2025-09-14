import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar"
import "../styles/Userdetails.css";


function UserDetails() {




  const { id } = useParams(); 
  const [user, setUser] = useState(null);
  const [updatee, setUpdatee] = useState("");
  const [color, setColor]= useState("");



  useEffect(() => {
    if (updatee === "Accepted") {
      setColor("green");
    } else if (updatee === "Rejected") {
      setColor("red");
    } else {
      setColor("");
    }
  }, [updatee]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/data/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error("Error:", err));
  }, [id]);




  const update = async (status) => {
    try {
      const res = await axios.patch(`http://localhost:5000/data/${id}/status`, { status });
      setUser(res.data); 
    } catch (err) {
      console.error("Error updating status:", err);
    }
    setUpdatee(status);
  };



  if (!user) {
    return <p className="text-center mt-10">Loading user details...</p>;
  }

  return (
    <>
      <Navbar />


<div className="flex">
      <Sidebar  /> 
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">User Details - {user._id}</h1>
        <p><strong>Name:</strong> {user.firstname} {user.lastname}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Designation:</strong> {user.designation}</p>
        <p><strong>Company:</strong> {user.companyname}</p>
        <p><strong>Phone:</strong> {user.phonenumber}</p>
        <p><strong>Title:</strong> {user.title}</p>
        <p><strong>Feedback:</strong> {user.feedback}</p>
        <p><strong>File:</strong> {user.file}</p>
        <button className='btnview' onClick={() => update("Accepted")}>ACCEPTED</button>
        <button className='btndelete' onClick={() => update("Rejected")}>REJECTED</button>
        <h1 className="result">Status : <span style={{ color: color }}> {updatee}</span></h1>

      </div>
      </div>
      <Footer />
    </>
  );
}

export default UserDetails;
