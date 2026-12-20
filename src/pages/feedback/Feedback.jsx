import { Typography} from "antd"
import { Link, useNavigate} from "react-router-dom";
import React, { useContext, useState } from 'react';
import {Rate} from "antd"
import axios from "axios";
import { Context } from "../../context/Context";

function FeedBack(){
  const {user}=useContext(Context)
  const navigate = useNavigate();
  
    const [first,setfirst]=useState();
    const [second,setsecond]=useState();
    const [third,setthird]=useState();

    const[feed,setfeed]=useState("");
    const[fid,setfid]=useState();
 
    const customConfig = {
      headers: {
      'Content-Type': 'application/json'
      }
    };
    const handleSubmit=async (e)=>{
      e.preventDefault();
      const details = JSON.stringify( {
        
        "student": {
            "id":user.id
        },
        "faculty": {
            "id": fid
        },
        "course": {
            "id":user.courseid
        },
        "jsonFeedback": feed,
        "rating": first+second+third
    });
      
      
      const res=await axios.post("http://localhost:7080/feedback",details,customConfig).then(()=>navigate("/student"))
      console.log(res)
    }
     return<div>
     <Typography.Title level={4}>FeedBack Form</Typography.Title>
     <h6>Rate our functionalites based on your experiance. It will help us to grow.</h6>
     <h2>Punctuality:</h2>
     <Rate defaultValue={0} allowHalf tooltips={["Bad","Normal","Good", "Great" , "Best"]} onChange={(value)=>{
      setfirst(value)
     }}/>
     <h2>Teaching:</h2>
     <Rate defaultValue={0} allowHalf allowClear tooltips={["Bad","Normal","Good", "Great" , "Best"]} onChange={(value)=>{
      setsecond(value)
      // console.log("You are rated as",setsecond((value)),"star")
      // console.log("value at first",{second})
     }}/>
     <h2>Communication:</h2>
     <Rate defaultValue={0} allowHalf allowClear tooltips={["Bad","Normal","Good", "Great" , "Best"]} onChange={(value)=>{
      setthird(value)
      // console.log("You are rated as",setthird((value)),"star")
      // console.log("value at first",{third})
     }}/>
     
        <br></br>
        <br></br>
        <form action="" className="Form" onSubmit={handleSubmit}>
            
            <label><h5>Enter facultyid </h5></label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <input type="text" className="registerInput" placeholder="Enter Faculty ID..."  onChange={e=>setfid(e.target.value)}/><br></br><br></br>
            <label><h5>Courseid : {user.courseid}</h5></label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            {/* <input type="text" className="registerInput" placeholder="Enter Course ID..."  onChange={e=>setcid(e.target.value)}/> */}
            <br></br><br></br>
            <label htmlFor=""><h5>Studentid : {user.id}</h5></label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            {/* <input type="text" className="registerInput"  placeholder="Enter your ID..." onChange={e=>setsid(e.target.value)}/> */}
            <br></br><br></br>
            <label><h5>Enter feedback  </h5>   </label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <input type="textarea" className="registerInput" placeholder="Enter Feedback..." onChange={e=>setfeed(e.target.value)} style={{width:200,height:140}}/><br></br><br></br>
            {/* <Form> */}
      {/* <Form.Group  className="mb-3" controlId="exampleForm.ControlTextarea1">
        <Form.Label><h4>Any suggestions</h4></Form.Label>
        <Form.Control as="textarea" rows={3} name="jsonFeedback"/>
      </Form.Group> */}
      {/* <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label><h5>Drop Email to connect</h5></Form.Label>
        <Form.Control type="email" placeholder="name@example.com" />
      </Form.Group>
    </Form> */}
    <br></br>
            <button className="registerButton"><h6>Submit FeedBack</h6></button>
        </form>
        <br></br>
            <button className="registerLoginButton" type="submit"><h6><Link className="link" to={"/"}
             >Go to Profile</Link></h6></button>
          
     </div>
}
export default FeedBack