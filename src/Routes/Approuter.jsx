
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "../component/Header";
import Footer from "../component/Footer";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import Addroom from "../pages/AddRoom";
import ManageListings from "../pages/Managelisting";
import RoomListing from "../pages/Roomlisting";
import RoomDetails from "../pages/RoomDetails";

export default function AppRouter() {
  return (
    <Router>
      <Header/>
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/add-room" element={<Addroom/>}/>
          <Route path="/manage-listings" element={<ManageListings/>}/>
          <Route path="/rooms" element={<RoomListing/>}/>
          <Route path="/rooms/:id" element={<RoomDetails/>}/>
        </Routes>
      </main>
      <Footer/>
    </Router>
  );
}
