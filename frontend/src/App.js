import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "./pages/Adminhome";
import Login from "./pages/Login";
import Registration from "./pages/Registration"
import Thankyou from "./pages/Thankyou"
import UserDetails from "./pages/Userdetails ";
import Accepted from "./pages/Accepted";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Admin" element={<Admin/>} />
          <Route path="/Registration" element={<Registration/>} />
          <Route path="/Thankyou" element={<Thankyou/>} />
          <Route path="/user/:id" element={<UserDetails />} />
          <Route path="/Accepted" element={<Accepted />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
