import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets';
import { Menu, Sidebar, X } from 'lucide-react';
import SidebarNav from '../components/SidebarNav';
import { SignIn, useUser } from '@clerk/clerk-react';



const Layout = () => {
    const navigate = useNavigate();
    const [sidebar, setSidebar] = useState(false);
    const { user } = useUser();
    return user ? (
        <div className='flex flex-col item-start justify-start h-screen'>
            <nav className='w-full px-8 min-h-14 flex item-center justify-between border-b border-gray-200'>
                <div className="flex items-center space-x-2">
                    <img src={assets.logo} alt="" className="w-12  cursor-pointer" onClick={() => navigate('/')} />
                    <h3 className="text-2xl font-bold text-blue-400" >Praram</h3>
                    <h3 className="text-2xl font-bold text-red-400">.ai</h3>
                </div>
                {
                    sidebar
                        ? <X className='w-6 h-6 text-gray-600 sm:hidden' onClick={() => setSidebar(false)} />
                        : <Menu className='w-6 h-6 text-gray-600 sm:hidden' onClick={() => setSidebar(true)} />
                }
            </nav>


            <div className='flex-1 w-full flex h-[calc(100vh-64px)]'>
                <SidebarNav sbar={sidebar} setsb={setSidebar} />
                <div className='flex-1 bg-[#F4F7FB]'>
                    <Outlet />
                </div>
            </div>

        </div>
    ):(
        <div className='flex items-center justify-center h-screen'>
            <SignIn />
        </div>
    )
}

export default Layout