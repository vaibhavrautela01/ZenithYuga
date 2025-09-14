import React,{useState} from 'react'
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Registration.css";



function Registeration() {

const Navigate = useNavigate();





   const handle1 = () => {
    Navigate("/Thankyou"); 
  };
  
    
 const [step, setStep] = useState(1);

    

 const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    designation: "",
    companyname:"",
    phonenumber:"",
    title: "",
    feedback: "",
    file: "",
    rating: 0,
  });



   function change1(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }



   const handleFile = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };


  const Rating = (num) => {
  setFormData({ ...formData, rating: num }); 
};




const handle = async (e) => {
    

    try {
      const response = await axios.post("http://localhost:5000/profile", formData);
      console.log("Response:", response.data);

      

    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  };





  
  return (
    <>
        <Navbar/>

       


<form onSubmit={handle}>   
  
    {step===1 && (
        <div className='step1'>
            <h2 className='headz'>Step 1: Personal Info</h2>
    <div className='textbox'>        
    <input type="text" className='text' onChange={change1}  placeholder='First Name' name="firstname" />
    <input type="text" className='text' onChange={change1} placeholder='Last Name'  name="lastname"/>
    <input type="email" className='text' onChange={change1} placeholder='Email' name="email" required/>
    <input type="text" className='text' onChange={change1} placeholder='Designation'  name="designation"/>
    <input type="text" className='text' onChange={change1} placeholder='Company Name' name="companyname"/>
    <input type="text" className='text' onChange={change1} placeholder='Phone Number' name="phonenumber"/>
    </div>

    <button onClick={()=> setStep(2)} className='next' >Next Page</button>
    </div>
    )}


    {step===2 && (
         <>
            <h2 className='headz'>Step 2: Feedback</h2>

          <div className='b'>
          {[1, 2, 3, 4, 5].map((num) => (
              <span key={num} onClick={() => Rating(num)} style={{fontSize: "2rem", cursor: "pointer",color: num <= formData.rating ? "gold" : "gray", }}>★</span>
          ))}
          </div>


          
      <p>You rated: {formData.rating} star</p>

           
            <input type="text" className='text' name="title" placeholder="Title" onChange={change1} />
            <input type="text" className='feedback' name="feedback" placeholder="Detailed Feedback" onChange={change1} />
            <input type="file" name="file" onChange={handleFile} />
            
            <span><input type="checkbox" required className='check' /> I consent to my testimonial being published.</span>
          
            <span><button type="button" className='back' onClick={() => setStep(1)}>Back</button>
            <button type="submit" className='btn' onClick={handle1}>Submit</button></span>
          </>
        )}
</form>





        <Footer/>
    </>
  )
}

export default Registeration
