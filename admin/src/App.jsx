import React, { useContext } from 'react'
import Login from './Pages/Login'
import { ToastContainer, toast } from 'react-toastify';
import {AdminContext} from "./Context/AdminContext"
import Navbar from './Components/Navbar';
import Sidebar from './Components/Sidebar';
import {Routes, Route } from 'react-router-dom';
import Dashboard from './Pages/Admin/Dashboard';
import AllAppointments from './Pages/Admin/AllAppointments';
import AddDoctors from './Pages/Admin/AddDoctors';
import Doctorslist from './Pages/Admin/Doctorslist';
const App = () => {

  const{aToken}=useContext(AdminContext)


  return aToken?(
    <div className='bg-[#F8F9FD]'>
        <ToastContainer />
        <Navbar />
        <div className='flex items-start '>
          <Sidebar />
          <Routes>
            <Route path='/' element={<></>} />
            <Route path='/admin-dashboard' element={<><Dashboard /></>} />
            <Route path='/all-appointments' element={<><AllAppointments /></>} />
            <Route path='/add-doctors' element={<><AddDoctors /></>} />
            <Route path='/doctors-list' element={<><Doctorslist /></>} />
          </Routes>
        </div>
    </div>
  ):(
    <>
    <Login />
    <ToastContainer />
    </>
  )
}

export default App