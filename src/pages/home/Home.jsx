// import axios from "axios"
// import { useEffect, useState } from "react"
import Header from "../../components/header/Header"
// import Posts from "../../components/posts/Posts"
// import Sidebar from "../../components/sidebar/Sidebar"
import "./home.css" 

export default function Home() {
  // const [students,setStudents] = useState([])
  // useEffect(()=>{
  //   const fetchStudents=async ()=>{
  //     const res = await axios.post("/Student/",JSON.stringify({
  //           "password": "password",
  //           "fname": "fname",
  //           "lname": "lname",
  //           "username": "username",
  //           "email": "email",
  //           "contact": 12931812,
  //           "role": "role",
  //           "address": {
  //               "buildingNo": "",
  //               "street": "",
  //               "city": "",
  //               "state": "",
  //               "pincode": 401303
  //           },
  //           "course": {
  //           "id": 1
  //       }
  //       }),{
  //         headers: {
  //         'Content-Type': 'application/json'
  //         }
  //       });
  //     console.log(res);
  //   }
  //   fetchStudents()
  // })
  return (
    <div >
        <Header/>
        <div className="home">
            {/* <Posts/>
            <Sidebar/> */}
        </div>
    </div>
  )
}
