import React,{useState,useEffect} from 'react'
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
import Sidebar from '../components/Sidebar';
import { useNavigate } from "react-router-dom";
import '../styles/Adminhome.css';

function Adminhome() {


const [data, setData] = useState([]);

  const navigate = useNavigate();




useEffect(() => {
    axios.get("http://localhost:5000/data")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error:", err));
  }, []);



  const delete1 = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) return;

    try {
      await axios.delete(`http://localhost:5000/data/${id}`);
      setData((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };





  
  return (
    <>
        <Navbar/>

<div className="flex h-screen">
   <div className=''>
    <Sidebar  /> 
</div>
      <div className="p-6">
        <h1 className='heading'>Customer/Employee Feedback Dashboard</h1>

<div className='flex-[8]  flex flex-col '>

<h6 className='feedback'>User Feedbacks:</h6>


{data.map((user,index) => (
  <div key={user._id} className='map'>
     
    <span className='index'>  <strong>{index+1}  {")"}</strong>   </span>  
    <strong>Name:</strong> {user.firstname} {user.lastname}
    <h1><strong>Email: </strong> {user.email}</h1>
    <h1><strong>Feedback:</strong> {user.feedback}</h1>
    <button className='btnview' onClick={() => navigate(`/user/${user._id}`)}>View</button>
    <button className='btndelete' onClick={() => delete1(user._id)}>Delete</button>
  </div>
))}


</div>


</div>
</div>





        <Footer/>
    </>
  )
}

export default Adminhome
