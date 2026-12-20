import "./header.css"
import AOS from "aos"
import "aos/dist/aos.css"
import { useEffect } from "react"
export default function Header() {
  useEffect(()=>{
    AOS.init({duration:2000})
  })
  return (
    <div className='header' data-aos="zoom-in">
        <div className="headerTitles">
            <span className="headerTitleSm">React & Node</span>
            <span className="headerTitleLg">Coding</span>
        </div>
        <img src="https://i2.wp.com/s3.eu-west-2.amazonaws.com/fifteen-uploads/uploads/2019/04/shutterstock_1350986171.jpg?fit=1000%2C667&ssl=1" alt="" className="headerImg" />
    </div>
  )
}
