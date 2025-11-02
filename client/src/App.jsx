import { useState } from "react"
import Navbar from "./components/Navbar"
import { useLocation } from "react-router-dom";
import CarDetails from "./pages/CarDetails";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cars from "./pages/Cars";
import MyBookings from "./pages/MyBookings";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Dashboard from "./pages/owner/Dashboard";
import Layout from "./pages/owner/Layout";
import AddCar from "./pages/owner/AddCar";
import ManageBookings from "./pages/owner/ManageBookings";
import ManageCars from "./pages/owner/ManageCars";
import { Toaster } from 'react-hot-toast'
import { useAppContext } from "./context/AppContext";


function App() {

  const {ShowLogin} = useAppContext()
  const isOwnerPath = useLocation().pathname.startsWith('/owner')
  
  console.log(useLocation().pathname)
  console.log("app")
  

  return (
    <>
     <Toaster />
     {ShowLogin && <Login />}
     {!isOwnerPath && <Navbar />}
     <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/car-details/:id' element={<CarDetails />}></Route>
        <Route path='/cars' element={<Cars />}></Route>
        <Route path='/my-bookings' element={<MyBookings />}></Route>
        <Route path="/owner" element={<Layout />}>
          <Route index element = {<Dashboard />} />
          <Route path="add-car" element={<AddCar />}/>
          <Route path="manage-cars" element={<ManageCars />}/>
          <Route path="manage-bookings" element={<ManageBookings />}/>
        </Route>

     </Routes>
     <Footer />
    </>
  )
}

export default App
