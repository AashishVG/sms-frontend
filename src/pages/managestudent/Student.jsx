import React, { Component, useState } from "react";
import axios from "axios";
import "./Student.css";
import '../../../node_modules/bootstrap/dist/css/bootstrap.min.css';

const baseURL = "http://localhost:7080/student";

function Student() {
  const [student, setStudent] = useState([]);
  // const [stuadd,setstuadd]=useState("");
  React.useEffect(() => {
    axios.get(baseURL).then((response) => {
      console.log(response.data);
      setStudent(response.data);
      //setstuadd(response.data.address);
      console.log(student);
      //   setuser(JSON.stringify(response.data));
    });
  }, []);

  //   {
  //     "id": 1,
  //     "password": "123",
  //     "fname": "pooja",
  //     "lname": "mishra",
  //     "username": "pooja123",
  //     "email": "pooja@gmail.com",
  //     "contact": "9995673462",
  //     "role": "student",

  return (
    <div className="stud">
      {student.map((stud) => (
        <table key={stud.id} className="table table-sm table-dark">
        <thead>
          <tr>
            <th scope="col">S id</th>
            <th scope="col">S fname</th>
            <th scope="col">S lnam</th>
            <th scope="col">S username</th>
            <th scope="col">Stu email</th>
            <th scope="col">Student contact</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            
            <td>{stud.id}</td>
            <td>{stud.fname}</td>
            <td>{stud.lname}</td>
            <td>{stud.username}</td>
            <td>{stud.email}</td>
            <td>{stud.contact}</td>
          </tr>
        </tbody>
      </table>
        
      ))}
    </div>
  );
}

export default Student;

// function Profile() {
//   const [user, setuser] = useState("");
//   const [useradd,setuseradd]=useState("");
//   React.useEffect(() => {
//     axios.get(baseURL).then((response) => {
//       setuser(response.data);
//       setuseradd(response.data.address);
//       console.log(user);
//       //   setuser(JSON.stringify(response.data));
//     });
//   }, []);
