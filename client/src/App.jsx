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


function App() {

  const [ShowLogin, setShowLogin] = useState(false);
  const isOwnerPath = useLocation().pathname.startsWith('/cars')
  console.log(useLocation().pathname)
  console.log("app")
  

  return (
    <>
     {ShowLogin && <Login setShowLogin={setShowLogin} />}
     {!isOwnerPath && <Navbar setShowLogin={setShowLogin}/>}
     <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/car-details/:id' element={<CarDetails />}></Route>
        <Route path='/cars' element={<Cars />}></Route>
        <Route path='/my-bookings' element={<MyBookings />}></Route>

     </Routes>
     <Footer />
    </>
  )
}

export default App
