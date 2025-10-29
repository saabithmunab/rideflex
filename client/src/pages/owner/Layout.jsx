import React from 'react'
import NavbarOwner from '../../components/owner/NavbarOwner'
import Sidebar from '../../components/owner/SideBAR.JSX'
import { Outlet } from 'react-router-dom'
import Dashboard from './Dashboard'

const Layout = () => {
  return (
    <div className='flex flex-col'>
      <NavbarOwner />
      <div className='flex'>
        <Sidebar />
        <Outlet />
       
      </div>
     
    </div>
  )
}

export default Layout
