import React from 'react'
import { NavLink } from 'react-router-dom'
// import { assets } from '../../assets/assets'

const TeacherSidebar = () => {
  return (
    <div className='flex flex-col border-r border-gray-200 min-h-full pt-6 text-gray-400'>
        <NavLink end={true} to='/teacher' className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${isActive && "bg-cyan-800 border-r-4 border-primary"}`}>
            {/* <img src={assets.home_icon} alt="" className='min-w-4 w-5' /> */}
            <p className='hidden md:inline-block'>Dashboard</p>
        </NavLink>

        <NavLink  to='/teacher/addstudent' className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${isActive && "bg-cyan-800 border-r-4 border-primary"}`}>
            {/* <img src={assets.add_icon} alt="" className='min-w-4 w-5' /> */}
            <p className='hidden md:inline-block'>Add Student</p>
        </NavLink>

        <NavLink  to='/teacher/addsubject' className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${isActive && "bg-cyan-800 border-r-4 border-primary"}`}>
            {/* <img src={assets.list_icon} alt="" className='min-w-4 w-5' /> */}
            <p className='hidden md:inline-block'>Add Subject</p>
        </NavLink>

        <NavLink  to='/teacher/eveluate' className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${isActive && "bg-cyan-800 border-r-4 border-primary"}`}>
            {/* <img src={assets.comment_icon} alt="" className='min-w-4 w-5' /> */}
            <p className='hidden md:inline-block'>Evaluate Exam</p>
        </NavLink>

        <NavLink  to='/teacher/notification' className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${isActive && "bg-cyan-800 border-r-4 border-primary"}`}>
            {/* <img src={assets.comment_icon} alt="" className='min-w-4 w-5' /> */}
            <p className='hidden md:inline-block'>Notifications</p>
        </NavLink>
    </div>
  )
}

export default TeacherSidebar