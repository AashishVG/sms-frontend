import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"
import "./settings.css"
// import Sidebar from "../../components/sidebar/Sidebar"
export default function Settings() {
  const navigate=useNavigate();
  const [user,setStud] = useState({})
  const {search}= useLocation();
  const [fname,setFname] = useState("")
const [lname,setLname] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [username,setUsername] = useState("")
const [contact,setContact] = useState("")
// const [role,setRole] = useState("")
// const [courseid,setCourseid] = useState(1)

// const [addressId,setAddressId] = useState("")
// const [buildingNo,setBuildingNo] = useState("")
// const [street,setStreet] = useState("")
// const [city,setCity] = useState("")
// const [state,setState] = useState("")
// const [pincode,setPincode] = useState("")

  useEffect(() => {
    console.log("/"+search.split("=")[0].substring(1)+"/"+search.split("=")[1])
    const fetchStudent = async () => {
      const res = await axios.get("http://localhost:7080/"+search.split("=")[0].substring(1)+"/"+search.split("=")[1]);
      console.log(res.data)
      setStud(res.data);
    };
    fetchStudent();
  }, [search]);

  const customConfig = {
  headers: {
  'Content-Type': 'application/json'
  }
};
const handleSubmit=async (e)=>{
  e.preventDefault();
  // setRole(user.role);
  const details = JSON.stringify({
    "password": password,
    "fname": fname,
    "lname": lname,
    "username": username,
    "email": email,
    "contact": contact,
    "role": user.role,
    "address": {
        "buildingNo": user.address.buildingNo,
        "street": user.address.street,
        "city": user.address.city,
        "state": user.address.state,
        "pincode": user.address.pincode
    },
    "course": {
    "id": user.courseid
}
});
  await axios.put(`http://localhost:7080/${user.role.toLowerCase()}/${user.id}`,details,customConfig).then(res=>{
  console.log(res)
  navigate("/faculty")
}).catch(err=>{
    console.log(err)
  })
}



  return (
    <div className="settings">
      <div className="settingsWrapper">
        <div className="settingsTitle">
          <span className="settingsUpdateTitle">Update {user.fname} {user.lname} Account</span>
          <span className="settingsDeleteTitle">Delete Account</span>
        </div>
        {/* <form action="" className="settingsForm">
          <label htmlFor="">Profile Picture</label>
          <div className="settingsPP">
            <img src="https://images.pexels.com/photos/10272685/pexels-photo-10272685.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="" />
            <label htmlFor="fileInput"><i className="settingsPPIcon fa-regular fa-user"></i></label>
            <input type="file" id="fileInput" style={{ display: "none" }} />
          </div>
          <label>Username</label>
          <input type="text" placeholder="Ashish" />
          <label>Email</label>
          <input type="email" placeholder="ashish@gmail.com" />
          <label>Password</label>
          <input type="password" />

          <label>First Name</label>
            <input type="text"  placeholder="Enter your first name..." name="fname" />
            <label>Last Name</label>
            <input type="text"  placeholder="Enter your last name..." name="lname" />
          
            <label>Contact</label>
            <input type="number" placeholder="Enter your contact..." name="contact" />

          <label>Building name and no.</label>
            <input type="text"  placeholder="Enter your building name and no..." name="buildingNo" />
            <label>Street</label>
            <input type="text"  placeholder="Enter your last name..." name="street" />
            <label>City</label>
            <input type="text"  placeholder="Enter your city..." name="city" />
            <label htmlFor="">State</label>
            <input type="text"   placeholder="Enter your state..." name="state"/>
            <label>Pincode</label>
            <input type="number"  placeholder="Enter your pincode..." name="pincode" />

          <button className="settingsSubmit">Update</button>
        </form> */}

<form action="" className="settingsForm" onSubmit={handleSubmit}>
          <label htmlFor="">Profile Picture</label>
          <div className="settingsPP">
            <img src="https://images.pexels.com/photos/10272685/pexels-photo-10272685.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="" />
            <label htmlFor="fileInput"><i className="settingsPPIcon fa-regular fa-user"></i></label>
            <input type="file" id="fileInput" style={{ display: "none" }} />
          </div>
          <label>Username : {user.username}</label>
          <input type="text" placeholder={user.username}  onChange={e=>setUsername
            (e.target.value)}/>
          <label>Email : {user.email}</label>
          <input placeholder={user.email} type="email" onChange={e=>setEmail
            (e.target.value)}/>
          <label>Password</label>
          <input placeholder={user.password} type="password" onChange={e=>setPassword
            (e.target.value)}/>

          <label>First Name : {user.fname}</label>
            <input placeholder={user.fname} type="text"   name="fname" onChange={e=>setFname
            (e.target.value)}/>
            <label>Last Name : {user.lname}</label>
            <input placeholder={user.lname} type="text"  name="lname" onChange={e=>setLname
            (e.target.value)}/>
          
            <label>Contact : {user.contact}</label>
            <input placeholder={user.contact} type="number"  name="contact" onChange={e=>setContact
            (e.target.value)}/>

          {/* <label>Building name and no.</label>
            <input placeholder={user.address.buildingNo} type="text"  name="buildingNo" onChange={e=>setBuildingNo
            (e.target.value)}/>
            <label>Street</label>
            <input placeholder={user.address.street} type="text"   name="street" onChange={e=>setStreet
            (e.target.value)}/>
            <label>City</label>
            <input placeholder={user.address.city} type="text"  name="city" onChange={e=>setCity
            (e.target.value)}/>
            <label htmlFor="">State</label>
            <input placeholder={user.address.state} type="text"    name="state" onChange={e=>setState
            (e.target.value)}/>
            <label>Pincode</label>
            <input placeholder={user.address.pincode} type="number"  name="pincode" onChange={e=>setPincode
            (e.target.value)}/>
            <label>{user.role}</label> */}

          <button className="settingsSubmit">Update</button>
        </form>

      </div>
      {/* <Sidebar /> */}
    </div>
  )
}
