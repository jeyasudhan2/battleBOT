import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { MdDoubleArrow } from "react-icons/md";


const BBScoreBoards = () => {

  return (
    <>
    <nav className='flex  rounded-[3px]   gap-3  px-2   w-max    text-[#00000]' >

    <Link className='relative inline-block after:block after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 after:mb-2 hover:after:w-full'  to="tournament">Tournament</Link><span className='text-[13px] relative top-2'> <MdDoubleArrow /></span>
    <Link className='relative inline-block after:block after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 after:mb-2 hover:after:w-full' to="championship">Championship</Link>
    </nav>
     <div className="bg-[#adb5bd] rounded-bl-[30px] rounded-br-[30px] flex flex-wrap overflow-x-hidden   text-black w-full h-screen p-6">
    <Outlet/>
    </div>
    
    </>
  )
}

export default BBScoreBoards