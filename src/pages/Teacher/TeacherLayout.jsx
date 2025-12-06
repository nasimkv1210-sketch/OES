import React from 'react'
// import { assets } from '../../assets/assets'
import { Outlet, useNavigate } from 'react-router-dom'
import TeacherSidebar from './TeacherSidebar'


const TeacherLayout = () => {
    const navigate = useNavigate()

    const logout = () => {
        navigate('/')
    }
  return (
    <>
        <div className='flex items-center justify-between py-2 h-[70px] px-4 sm:px-12 border-b border-gray-200 mt-[40px]'>
            {/* <img src={assets.logo} alt="" className='w-32 sm:w-40 cusor-pinter'
                onClick={()=> navigate('/')} /> */}
                <p className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent text-3xl font-bold">
          OES
        </p>
            <button onClick={logout} className='text-sm px-8 py-2 bg-cyan-700 text-white rounded-full cursor-pointer'>Logout</button>
        </div>
        <div className='flex h-[calc(100vh-70px)]'>
            <TeacherSidebar/>
            <Outlet/>
        </div>
    </>
  )
}

export default TeacherLayout