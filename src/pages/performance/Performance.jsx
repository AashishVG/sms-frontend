import Table from 'react-bootstrap/Table';
import { Typography } from "antd"
import React, { useContext, useEffect, useState } from 'react'
import axios from "axios";
import { Context } from '../../context/Context';

function Performance(){
    const [userinfo, setuserinfo] = useState([]);
    const {user}= useContext(Context)
    useEffect( () =>{
        axios.get("http://localhost:7080/assesment").then((response) => {
        console.log((response.data));
        setuserinfo(response.data)
      }).catch(err=>console.log(err))
    },[]);
    
    
    
return<div style={{marginTop:"40px"}}>
        <Typography.Title level={1}>Performance </Typography.Title>
    

      <h5>Assessment Details</h5>
     <Table striped="columns">
      <thead>
        <tr>
          <th>Id</th>
          <th>Student Name</th>
          <th>Duration</th>
          <th>MarksObtained</th>
          <th>Test Name</th>
          <th>Schedule</th>
          <th>TotalMarks</th>
         <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {userinfo.map((u)=>(u.student.id===user.id ?
          (<tr key={u.id}>
          <td>{u.id}</td>
          <td>{u.student.fname} {u.student.lname}</td>
          <td>{u.duration}</td>
          <td>{u.marksObtained}</td>
          <td>{u.name}</td>
          <td>{u.scheduled}</td>
          <td>{u.totalMarks}</td>
           <td>Updated</td>
         
        </tr>):<></>
        ))}
        
      </tbody>
    </Table>
 

     </div>
}
export default Performance