import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar"

function AcceptedUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAcceptedUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/accepted");
      setUsers(res.data);
    } catch (err) {
      setError("Failed to fetch accepted requests");
      console.error("Error fetching accepted users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAcceptedUsers();
  }, []);



  return (
    <>
      <Header/>
<div className="flex">
      <Sidebar/>
      <div className="p-6 max-w-4xl ">
        
        <div className="grid gap-4">
          {users.map((user) => (
            <div key={user._id} className="p-4 bg-white shadow rounded-lg border hover:shadow-md transition">
              <p><b>Name:</b> {user.firstname} {user.lastname}</p>
              <p><b>Email:</b> {user.email}</p>
              <p><b>Designation:</b> {user.designation}</p>
              <p><b>Company:</b> {user.companyname}</p>
              <p><b>Phone:</b> {user.phonenumber}</p>
              <p><b>Feedback:</b> {user.feedback}</p>
              <p className="text-green-600 font-semibold mt-2">Status: {user.status}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <Footer/>
      
    </>
  );
}

export default AcceptedUsers;
