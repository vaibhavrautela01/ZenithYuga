import React from 'react'
import { useNavigate } from "react-router-dom";

function Thankyou() {

const Navigate = useNavigate();

    const handle = () => {
        Navigate("/Login"); 
      }

  return (
    <div>
      <h1>Thank You for Registering!</h1>
      <p>We appreciate your interest and will get back to you soon.</p>
      <button onClick={handle}>Go Back to Home Screen</button>
    </div>
  )
}

export default Thankyou
