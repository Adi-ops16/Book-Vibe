import React from 'react';
import Navbar from '../../Component/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Component/Footer';
import { ToastContainer } from 'react-toastify';
const Root = () => {
    return (
        <div className='flex flex-col min-h-screen'>
            <Navbar></Navbar>
            <div className='flex-1'><Outlet></Outlet></div>
            <Footer></Footer>
            <ToastContainer/>
        </div>
    );
};

export default Root;