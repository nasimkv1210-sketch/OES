import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import TeacherLayout from './pages/Teacher/TeacherLayout'
import TeacherDashboard from './pages/Teacher/TeacherDashboard'
import AddStudent from './pages/Teacher/AddStudent'
import AddSubject from './pages/Teacher/AddSubject'
import EvaluateExam from './pages/Teacher/EvaluateExam'
import Notification from './pages/Teacher/Notification'

const App = () => {
  return (
    <div>
      <Navbar/>
     
        <Routes>
           <Route path="/" element={<Home/>} />
           <Route path='/teacher' element={true ? <TeacherLayout/> : <Login/>}>
            <Route index element={<TeacherDashboard/>}/>
            <Route path='addstudent' element={<AddStudent/>}/>
            <Route path='addsubject' element={<AddSubject/>}/>
            <Route path='eveluate' element={<EvaluateExam/>}/>
            <Route path='notification' element={<Notification/>}/>
         </Route>
        </Routes>
      <Footer/>
    </div>
  )
}

export default App
