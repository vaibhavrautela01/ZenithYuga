import React,{useState} from 'react'
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";


function Login() {

const Navigate = useNavigate();

const [email,setEmail]=useState("");
const [pass,setPass]=useState("");




const aa = (e) => {

    const Email = "admin@site.com";
    const Pass = "1234";

    if (email === Email && pass === Pass) {
      Navigate("/Admin");
    } else {
        alert("Invalid Password.");
    }
  };


const handle9=()=>{
  Navigate("/Registration")
}

    return (
      <div >
    <div className='login'>
<img src="/T.png" alt="My Logo" className='mini'/>
      

      
      <main className="log">
      <form onSubmit={aa}>  
        <h1 className='heading'>Welcome to Testimonial!</h1>
     <div className='box'>Enter your Username:<input type="text" placeholder='Username' onChange={(e) => setEmail(e.target.value)} required className='text'/></div>
      <div className='box'>Enter Password:<input type="password" placeholder='Password' onChange={(e) => setPass(e.target.value)} required className='text'/></div>
     <button type="button" onClick={handle9}>Want to Go on Feedback Page?</button>
      <button type="submit" className='btn'>Login</button>
      



      </form>
      </main>

     <div className="photo" ><img src="/logo.png" alt="My Logo"/></div>
    </div>
      
    </div>
  )
}

export default Login
