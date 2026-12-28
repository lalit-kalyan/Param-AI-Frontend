import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useClerk, useUser, Protect } from '@clerk/clerk-react'
import { Eraser, FileText, Hash, House, Image, Scissors, SquarePen, Users , LogOut } from 'lucide-react';


const navItems = [
    { to: '/ai', label: 'Dashboard', Icon: House },
    { to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
    { to: '/ai/blog-title', label: 'Blog Titles', Icon: Hash },
    { to: '/ai/generate-images', label: 'Generate Images', Icon: Image },
    { to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
    { to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors },
    { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
    { to: '/ai/community', label: 'Community', Icon: Users },
];


const SidebarNav = ({ sbar, setsb }) => {
    const navigate = useNavigate();
    const { user } = useUser();
    const { signOut, openUserProfile } = useClerk();


    return (
        <div className={`w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center max-sm:absolute top-14 bottom-0 ${sbar ? 'translate-x-0' : 'max-sm:-translate-x-full'} transition-all duration-300 ease-in-out`}>

            <div className='my-7 w-full' >
                <img src={user.imageUrl} alt="user avatar" className='w-13 rounded-full mx-auto' />
                <h1 className='mt-1 text-center'>{user.fullName}</h1>
                <div>
                    {
                        navItems.map(({ to, label, Icon }) => (
                            <NavLink key={to} to={to} end={to === `/ai`} onClick={() => setsb(false)} className={({ isActive }) => `px-3.5 py-2.5   flex flexitem-center gap-3 rounded ${isActive ? 'bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white' : ''}`} >
                                {({ isActive }) => (
                                    <>
                                        <Icon className={`w-4 h-4 ${isActive ? 'text-white' : ''}`} />
                                        {label}
                                    </>
                                )}
                            </NavLink>
                        ))
                    }
                </div>

            </div>
            <div className='w-full border-t border-gray-200 p-4 px-7 flex items-center justify-between' >
                <div onClick={openUserProfile} className='flex gap-2 items-center cursor-pointer'>
                    <img src={user.imageUrl} alt="userprofile pic" className='w-8 rounded-full' />
                    <p className='text-xs text-gray-500' >
                        <Protect plan='premium'>
                            Premium
                        </Protect>
                    </p>

                </div>
                <LogOut className='w-5 h-5 text-grat-400 hover:text-gray-700 transition cursor-pointer' onClick={() => signOut()} />

            </div>


        </div>
    )
}

export default SidebarNav