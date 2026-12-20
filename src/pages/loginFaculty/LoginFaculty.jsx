import axios from "axios"
import { useContext, useRef } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Context } from "../../context/Context";
import "./login.css"

export default function Login() {
  // const [email,setEmail] = useState("")
  // const [password,setPassword] = useState("")
  const userRef=useRef();
  const passwordRef = useRef();
  const {dispatch, isFetching} = useContext(Context)
  const navigate=useNavigate();


  const handleSubmit=async (e)=>{
    e.preventDefault()
    dispatch({type:"LOGIN_START"});
    await axios.post("http://localhost:7080/login/faculty",{email:userRef.current.value,password:passwordRef.current.value}).then(res=>{
      dispatch({type:"LOGIN_SUCCESS",payload:res.data});
      navigate("/faculty")
    }).catch(err=>{
      dispatch({type:"LOGIN_FAILURE"});
    })
    
  }

  return (
    <div className="login">
        <span className="loginTitle">Faculty Login</span>
        <form action="" className="loginForm" onSubmit={handleSubmit}>
            <label>Email</label>
            <input type="text" className="loginInput" placeholder="Enter your email..." ref={userRef}/>
            <label htmlFor="">Password</label>
            <input type="password" className="loginInput"  placeholder="Enter your password..." ref={passwordRef}/>
            <button className="loginButton" type="submit" disabled={isFetching}>Login</button>
        </form>
            <button className="loginRegisterButton"><Link className="link" to={"/register"}
             >Register</Link></button>
             <button className="loginAdminButton"><Link className="link" to={"/login/admin"}
             >Admin Login</Link></button>
             <button className="loginFacultyButton"><Link className="link" to={"/login/student"}
             >Student Login</Link></button>
    </div>
  )
}
