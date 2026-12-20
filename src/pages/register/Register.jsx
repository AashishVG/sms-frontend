import "./register.css"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import axios from "axios"

export default function Register() {
  const [fname, setFname] = useState("")
  const [lname, setLname] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")
  const [contact, setContact] = useState("")
  const [role, setRole] = useState("")
  const [courseid, setCourseid] = useState(1)
  const navigate = useNavigate()

  const customConfig = {
    headers: {
      'Content-Type': 'application/json'
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const details = JSON.stringify({
      "password": password,
      "fname": fname,
      "lname": lname,
      "username": username,
      "email": email,
      "contact": contact,
      "role": role,
      "address": {
        "buildingNo": "",
        "street": "",
        "city": "",
        "state": "",
        "pincode": ""
      },
      "course": {
        "id": courseid
      }
    });
    const link = role.toLowerCase();
    console.log(link)
    const res = await axios.post(`http://localhost:7080/${link}`, details, customConfig).then(() => {
      navigate("/login")
    })
    console.log(res)
  }
  // 

  return (

    <div className="register">
      <span className="registerTitle">Register</span>
      <form action="" className="Form" onSubmit={handleSubmit}>
        <div className="registerForm">


          <div className="registerLeft">
            <label>First Name</label>
            <input type="text" className="registerInput" placeholder="Enter your first name..." onChange={e => setFname
              (e.target.value)} />
            <label>Last Name</label>
            <input type="text" className="registerInput" placeholder="Enter your last name..." onChange={e => setLname
              (e.target.value)} />
            <label>Email</label>
            <input type="email" className="registerInput" placeholder="Enter your email..." onChange={e => setEmail
              (e.target.value)} />
            <label htmlFor="">Password</label>
            <input type="password" className="registerInput" placeholder="Enter your password..." onChange={e => setPassword
              (e.target.value)} />
          </div>
          <div className="registerRight">
            <label>User Name</label>
            <input type="text" className="registerInput" placeholder="Enter your user name..." onChange={e => setUsername
              (e.target.value)} />
            <label>Contact</label>
            <input type="number" className="registerInput" placeholder="Enter your contact..." onChange={e => setContact
              (e.target.value)} />
            <label>Role</label>
            {/* <input type="text" className="registerInput" placeholder="Enter your role..." onChange={e => setRole
              (e.target.value)} /> */}
            <div onChange={e => setRole
              (e.target.value)}>
              <input type="radio" value="Student" name="role" /> Student
              <input type="radio" value="Faculty" name="role" /> Faculty
            </div>
            <label>Course Id</label>
            <input type="number" className="registerInput" placeholder="Enter your course id..." onChange={e => setCourseid
              (e.target.value)} />
          </div>
        </div>


        <button className="registerButton">Register</button>
      </form>
      <button className="registerLoginButton" type="submit"><Link className="link" to={"/login"}
      >Login</Link></button>
    </div>
  )
}
