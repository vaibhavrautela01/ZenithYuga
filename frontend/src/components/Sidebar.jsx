import React from 'react'
import { useNavigate } from "react-router-dom";
import "../styles/Sidebar.css"

function Sidebar() {

  const navigate = useNavigate();
  const handle=()=>{
navigate('/Accepted');
  }



  return (
    <div className='sidebar'>
     
        <h1 className='subheading'>Welcome! Admin</h1>
        <h1 className='heading2'>ID: 4321</h1>
        <h1 className='heading3'>Email:admin@site.com</h1> 

       <div className='sidebutton'> <button onClick={handle}>APPROVED REQUEST</button><br/></div>
      
    </div>
    
  )
}

export default Sidebar
