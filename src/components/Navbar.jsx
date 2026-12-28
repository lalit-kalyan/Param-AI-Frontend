import React from 'react';
import Pie from '../../public/pie.svg';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';

const Navbar = () => {
    const navigate = useNavigate();
    const { isSignedIn, user } = useUser();
    const clerk = useClerk();


    return (
        <div className="fixed z-5 w-full backdrop-blur-2xl flex justify-between items-center py-3 px-4 sm:px-20 xl:px-32">
            <div className="flex items-center space-x-2">
                <img src={Pie} alt="" className="w-22  cursor-pointer" onClick={() => navigate('/')} />
                <h3 className="text-4xl font-bold text-blue-400" >Praram</h3>
                <h3 className="text-4xl font-bold text-red-400">.ai</h3>
            </div>
            {
                isSignedIn ? <UserButton/> :
                    <button onClick={() => clerk.openSignIn()} className='flex item-center gap-2 rounded-full text-sm cursor-pointer bg-primary text-white px-10 py-2.5' >Get Started <ArrowRight className='w-4 h-4' /> </button>
            }

        </div>
    )
}

export default Navbar;