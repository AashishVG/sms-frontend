import { Link } from "react-router-dom"
import { useContext, useState } from "react"
import axios from "axios"
import { Context } from "../../context/Context";


export default function Submission() {

const[asg,setasg]=useState("");
const[links,setlinks]=useState("");
const[cid,setcid]=useState();
const[sid,setsid]=useState();
const {user,dispatch} = useContext(Context);

const customConfig = {
  headers: {
  'Content-Type': 'application/json'
  }
};
const handleSubmit=async (e)=>{
  e.preventDefault();
  const details = JSON.stringify({
    
    "assignment": asg,
    "assignmentUpload": links,
    "statusUpload": true,
    "student": {
        "id": user.id
    },
    "course": {
        "id": user.courseid
    }
});
  
  
  const res=await axios.post("http://localhost:7080/submission",details,customConfig)
  console.log(res)
}
// 

  return (

    <div className="register">
        <span className="registerTitle"><h1>Submit Assignment</h1></span>
        <br></br>
        <br></br>
        <form action="" className="Form" onSubmit={handleSubmit}>
            <label>Assignment Name     </label>
            <input type="text" className="registerInput" placeholder="Enter your Assignment name..." onChange={e=>setasg(e.target.value)}/><br></br>
            <label>Google Drive link   </label>
            <input type="text" className="registerInput" placeholder="Google link here..."  onChange={e=>setlinks(e.target.value)}/><br></br>
            <label>Courseid : {user.courseid}</label>
            <label htmlFor="">Studentid : {user.id}</label>

            <button className="registerButton"><h6>Submit Assignment</h6></button>
        </form>
        <br></br>
            <button className="registerLoginButton" type="submit"><h6><Link className="link" to={"/"}
             >Go to Profile</Link></h6></button>
    </div>
  )
}
