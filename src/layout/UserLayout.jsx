import React from 'react'
import Navbar from '../Atoms/Navbar'
import Footer from '../Atoms/Footer'
import { Outlet } from 'react-router-dom'
import Breadcrumbs from '../Components/Breadcrumbs'

const UserLayout = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    
    </>
  )
}

export default UserLayout