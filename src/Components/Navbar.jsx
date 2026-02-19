import React from 'react'
import logo from '/src/assets/imgs/logo.png'
import { RiMenu3Line, RiNotification2Fill, RiNotification3Fill, RiPhoneLine } from '@remixicon/react'

function Navbar() {
  return (
    <div className=''>
        <nav className='flex sm:min-w-[600px] sm:py-[10px] sm:px-[25px] px-[70px] py-[15px] items-center justify-between'>
            <div className='flex items-center gap-[18px]'>
                <img className='h-[50px] sm:h-[30px]' src={logo} alt="" />
            </div>
            <div className='flex sm:hidden md:flex lg:flex items-center font-mono lg:text-[18px] sm:text-[12px] font-[900] gap-[30px]'>
                <h4>Home</h4>
                <h4>Courses</h4>
                <h4>Cohort 2.0</h4>
                <h4>Request Callback</h4>
                <h4>Classroom</h4>
                <h4 size={10} className='text-white'><RiNotification3Fill/></h4>
                <img className='h-[30px] w-[30px] rounded-[50%]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ5x1fmU848ZRk-FgZ1f1yHFc46_eObfNBsg&s" alt="" />
            </div>
            <div className='hidden sm:flex md:hidden lg:hidden items-center font-mono text-[18px] font-[900] gap-[30px]'>
                <RiPhoneLine/>
                <RiNotification2Fill/>
                <img className='h-[30px] w-[30px] rounded-[50%]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ5x1fmU848ZRk-FgZ1f1yHFc46_eObfNBsg&s" alt="" />
            </div>
        </nav>
    </div>
  )
}

export default Navbar