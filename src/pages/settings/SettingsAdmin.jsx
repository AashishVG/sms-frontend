import axios from "axios";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Context } from "../../context/Context";
import "./settings.css"
// import Sidebar from "../../components/sidebar/Sidebar"
export default function Settings() {

  const navigate=useNavigate();
  const {user,dispatch} = useContext(Context);
  const [fname,setFname] = useState("")
const [lname,setLname] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [username,setUsername] = useState("")
const [contact,setContact] = useState("")
const [role,setRole] = useState("")
// const [courseid,setCourseid] = useState(1)

// const [addressId,setAddressId] = useState("")
// const [buildingNo,setBuildingNo] = useState("")
// const [street,setStreet] = useState("")
// const [city,setCity] = useState("")
// const [state,setState] = useState("")
// const [pincode,setPincode] = useState("")



const customConfig = {
  headers: {
  'Content-Type': 'application/json'
  }
};
const handleSubmit=async (e)=>{
  e.preventDefault();
  setRole(user.role);
  const details = JSON.stringify({
    "password": password,
    "fname": fname,
    "lname": lname,
    "username": username,
    "email": email,
    "contact": contact,
    "role": role,
    // "address": {
    //     "buildingNo": buildingNo,
    //     "street": street,
    //     "city": city,
    //     "state": state,
    //     "pincode": pincode
    // },
//     "course": {
//     "id": courseid
// }
});
  const link=role.charAt(0).toUpperCase()+role.substring(1).toLowerCase();
  console.log(link)
  const res=await axios.put(`http://localhost:7080/${user.role.toLowerCase()}/${user.id}`,details,customConfig).then(res=>{dispatch({type:"LOGIN_SUCCESS",payload:res.data});
  console.log(res)
  navigate(`/${link}`);
  console.log(`/${link}/${user.id}`)
}).catch(err=>{
    console.log(err)
    console.log(`/${link}/${user.id}`)
  })
  console.log(res)
}

const handleDelete = async()=>{
  setRole(user.role);
  // const link=role.charAt(0).toUpperCase()+role.substring(1).toLowerCase();
  console.log(`/${user.role.toLowerCase()}/${user.id}`)
  await axios.delete(`http://localhost:7080/${user.role.toLowerCase()}/${user.id}`).then(()=>{
    dispatch({type:"LOGOUT"})
    alert("User deleted !!!")
    navigate("/")
  }).catch(err=>{
    console.log(err)
  })
}

  return (
    <div className="settings">
      <div className="settingsWrapper">
        <div className="settingsTitle">
          <span className="settingsUpdateTitle">Update Your Account</span>
          <span className="settingsDeleteTitle"><button className="settingsDeleteTitle" onClick={handleDelete}>Delete Account</button></span>
        </div>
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
            <input placeholder={user.fname} type="text"  name="fname" onChange={e=>setFname
            (e.target.value)}/>
            <label>Last Name : {user.lname}</label>
            <input placeholder={user.lname} type="text"  name="lname" onChange={e=>setLname
            (e.target.value)}/>
          
            <label>Contact : {user.contact}</label>
            <input placeholder={user.contact} type="number"  name="contact" onChange={e=>setContact
            (e.target.value)} />

          {/* <label>Building name and no.</label>
            <input value={user.buildingNo} type="text"  placeholder="Enter your building name and no..." name="buildingNo" onChange={e=>setBuildingNo
            (e.target.value)}/>
            <label>Street</label>
            <input value={user.street} type="text"  placeholder="Enter your street name..." name="street" onChange={e=>setStreet
            (e.target.value)}/>
            <label>City</label>
            <input value={user.city} type="text"  placeholder="Enter your city..." name="city" onChange={e=>setCity
            (e.target.value)}/>
            <label htmlFor="">State</label>
            <input value={user.state} type="text"   placeholder="Enter your state..." name="state" onChange={e=>setState
            (e.target.value)}/>
            <label>Pincode</label>
            <input value={user.pincode} type="number"  placeholder="Enter your pincode..." name="pincode" onChange={e=>setPincode
            (e.target.value)}/>
            <label>{user.role}</label> */}

          <button className="settingsSubmit">Update</button>
        </form>

      </div>
      {/* <Sidebar /> */}
    </div>
  )
}
