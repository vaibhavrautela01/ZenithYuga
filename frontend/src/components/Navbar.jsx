import React from "react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="nav">
      
      <div className="logo">Myportfy</div>
      
      <ul className="snav">
        <li>
          <a href="">Home</a>
          </li>
        <li>
          <a href="">About Us</a>
          </li>
        <li>
          <a href="">Services</a>
          </li>
        <li>
          <a href="">Project</a>
          </li>
        <li>
          <a href="">Blog</a>
          </li>
      </ul>

      <button className="call">
      
        <img src="/call.png" id="call"/>Let’s Talk
      
        </button>
    </nav>
  );
}

export default Navbar;
