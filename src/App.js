// import Topbar from "./components/topbar/Topbar";
import Register from "./pages/register/Register";
import Address from "./pages/address/Address";
import Login from "./pages/login/Login";
import LoginAdmin from "./pages/loginAdmin/LoginAdmin";
import LoginFaculty from "./pages/loginFaculty/LoginFaculty";
import Write from "./pages/write/Write";
import Webinar from "./pages/write/Webinar";
import Settings from "./pages/settings/Settings";
import SettingsStudFaculty from "./pages/settings/Settings Faculty";
import SettingsStudent from "./pages/settings/SettingsStudent";
import SettingsAdmin from "./pages/settings/SettingsAdmin";
// import Single from "./pages/single/Single";
import Home from "./pages/home/home";
import HomeAdmin from "./pages/homeAdmin/HomeAdmin";
import HomeFaculty from "./pages/homeFaculty/HomeFaculty";
import Quiz from "./pages/quiz/Quiz";
// import ManageStudent from "./pages/managestudent/Student"
import ManageAdminStudent from "./pages/managestudent/Managestud"
import ManageFacultyStudent from "./pages/managestudent/Managestudent_Faculty"
import ManageFaculty from "./pages/manageFaculty/ManageFaculty"
import ManageCourse from "./pages/manageCourse/ManageCourse"

import Contact from "./pages/home/contact"



import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import { useContext } from "react";
import { Context } from "./context/Context";
import TopbarRoute from "./components/topbar/TopbarRoute";
import FeedBack from "./pages/feedback/Feedback";
import Submission from "./pages/submission/Submission";
import Performance from "./pages/performance/Performance";
import Attendance from "./pages/attendance/Attendance";
import Timetable from "./pages/timetable/Timetable";
import GetFeedback from "./pages/getFeedback/GetFeeback";
import About from "./pages/home/about";
import Course from "./pages/home/course";

function App() {
  const {user} = useContext(Context);
  return (
    <Router>
      {/* <Topbar/> */}
      {/* AASHISH */}
      <TopbarRoute/>
      <Routes>
        <Route path="/*" element={<Home/>} />
        <Route path="/register" element={user ? <Home/> : <Register/>} />
        <Route path="/address" element={user ? <Home/> : <Address/>} />
        <Route exact path="/login" element={user ? <Home/> : <Login/>} />
        <Route path="/login/student" element={user ? <Home/> : <Login/>} />
        <Route path="/login/admin" element={user ? <HomeAdmin/> : <LoginAdmin/>} />
        <Route path="/login/faculty" element={user ? <HomeFaculty/> : <LoginFaculty/>} />
        <Route path="/admin/annoucement" element={user ? <Write/> :<Register/>} />
        <Route path="/faculty/announcement" element={user ? <Write/> :<Register/>} />
        <Route path="/admin/webinar" element={user ? <Webinar/> :<Register/>} />
        <Route path={"/settings"} element={user ? <Settings/> :<Register/> } />
        <Route path="/student/user" element={user ? <SettingsStudent/> :<Register/> } />
        <Route path="/faculty/user" element={user ? <SettingsStudent/> :<Register/> } />
        <Route path="/admin/user" element={user ? <SettingsAdmin/> :<Register/> } />
        <Route path="/student/timetable" element={user ? <Timetable/> :<Register/> } />
        <Route path="/faculty/lecture" element={user ? <Timetable/> :<Register/> } />
        <Route path="/faculty/manage/*" element={user ? <SettingsStudFaculty/> :<Register/> } />
        {/* Shivansh */}
        <Route path="/student/assesment" element={user ? <Quiz/> :<Register/> } />
        <Route path="/faculty/student" element={user ? <ManageFacultyStudent/> :<Register/> } />
        <Route path="/faculty/viewFeedback" element={user ? <GetFeedback/>:<Register/>}/>
        {/* MANOJ */}
        {/* HOME PAGE */}
        <Route path="/admin/student" element={user ? <ManageAdminStudent/> :<Register/> } />
        <Route path="/admin/faculty" element={user ? <ManageFaculty/> :<Register/> } />
        <Route path="/admin/manage/*" element={user ? <Settings/> :<Register/> } />        
                
        <Route path="/admin/course" element={user ? <ManageCourse/>:<Register/> } />
        <Route path="/contact" element={user ? <Contact/>:<Contact/> } />
        <Route path="/about" element={user ? <About/>:<About/>} />
        <Route path="/courses" element={user ? <Course/>:<Course/>} />
        {/* VEDANT */} 
        <Route path="/student/feedback" element={user ? <FeedBack/> :<Register/> } />
        <Route path="/student/submission" element={user ? <Submission/> :<Register/> } />
        <Route path="/student/report" element={user ? <Performance/> :<Register/> } />
        <Route path="/student/attendance" element={user ? <Attendance/> :<Register/> } />


        {/* <Route path="/post/:postId" element={<Single/>} /> */}
      </Routes>
    </Router>
  );
}

export default App;
