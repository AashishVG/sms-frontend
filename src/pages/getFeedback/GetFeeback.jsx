import React, { Component, useState } from 'react';
// import "../../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

 import './Getfeedback.css';

function GetFeedback() {
  const [studentFeedback, setstudentFeedback] = useState([]);
  // const [studentFaculty, setstudentFaculty] = useState([]);
  // const [studentCourse, setstudentCourse] = useState([]);

  React.useEffect(() => {
    axios.get("http://localhost:7080/feedback").then((response) => {
      setstudentFeedback(response.data);
      // setstudentFaculty((response.data.faculty));
      // setstudentCourse((response.data.faculty.));
      console.log(studentFeedback.faculty);
    });
  }, []);

  return (
    <div>
      <div className="stud">
      <table class="table table-light">
  <thead className='table-dark'>
    <tr>
      <th >Feedback</th>
      <th >Rating</th>
  
    </tr>
  </thead>
 
 
  {studentFeedback.map((stud) => (
          
         
    <tr>
   
      <td ><p>{stud.jsonFeedback}</p></td>
      <td><p>{stud.rating}</p></td>
   
    </tr>
   
     
        ))}
        </table>
      </div>
    </div>
  );
}

export default GetFeedback;
