import { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Context } from '../../context/Context';
import './topbar.css'
import AOS from "aos"
import "aos/dist/aos.css"
import Logo from '../../Images/logo.png'

export default function Topbar() {
  const {user,dispatch} = useContext(Context);
  const handleLogout=(e)=>{
    dispatch({type:"LOGOUT"})
  }
  useEffect(()=>{
    AOS.init({duration:2000})
  })
  return (
    <div className='top' data-aos="fade-down">
        <div className="topLeft">
          <img src={Logo}></img>
        <Link to={"https://www.facebook.com"} className="link"><i className="topIcon fa-brands fa-square-facebook"></i></Link>
        <Link to={"https://www.twitter.com"} className="link"><i className="topIcon fa-brands fa-square-twitter"></i></Link>
        <Link to={"https://www.pinterest.com"} className="link"><i className="topIcon fa-brands fa-square-pinterest"></i></Link>
        <Link to={"https://www.instagram.com"} className="link"><i className="topIcon fa-brands fa-square-instagram"></i></Link>
        </div>
        <div className="topCenter" data-aos="fade-down">
            <ul className="topList">
            <li className="topListItem"><Link to={"/student"} className="link">Home</Link></li>
                <li className="topListItem"><Link to={"/student/user"} className="link">UserProfile</Link></li>
                <li className="topListItem"><Link to={"/student/timetable"} className="link">Timetable</Link></li>
                <li className="topListItem"><Link to={"/student/feedback"} className="link">Feedback</Link></li>
                <li className="topListItem"><Link to={"/student/attendance"} className="link">Attendance</Link></li>
                <li className="topListItem"><Link to={"/student/report"} className="link">Performance Report</Link></li>
                
                <li className="topListItem"><Link to={"/student/submission"} className="link">Submission</Link></li>
                <li className="topListItem"><Link to={"/student/assesment"} className="link">Assesment</Link></li>
                <li className="topListItem"><Link to={"/login"} className="link" onClick={handleLogout}>{user && "LOGOUT"}</Link></li>
            </ul>
        </div>
        <div className="topRight" data-aos="fade-down">
          {
            user ? (<Link to={"/student/user"} className="link profile"><img className='topImage' src="https://images.pexels.com/photos/10272685/pexels-photo-10272685.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt=""  /><h1>{user.fname} {user.lname}</h1></Link>) : (<ul className='topList'>
              <li className='topListItem'>
            <Link to={"/login"} className="link">LOGIN</Link>
              </li>
              <li className='topListItem'>
            <Link to={"/register"} className="link">REGISTER</Link>
              </li>
            </ul>
            )
          }
            
            <i className="topSearchIcon fa-solid fa-magnifying-glass"></i>
        </div>
    </div>
  )
}
