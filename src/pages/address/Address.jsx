import "./address.css"

export default function Address() {
  return (
    <div className="address">
        <span className="addressTitle">Address</span>
        <form action="" className="addressForm">
            <label>Building name and no.</label>
            <input type="text" className="addressInput" placeholder="Enter your building name and no..." name="buildingNo" />
            <label>Street</label>
            <input type="text" className="addressInput" placeholder="Enter your last name..." name="street" />
            <label>City</label>
            <input type="text" className="addressInput" placeholder="Enter your city..." name="city" />
            <label htmlFor="">State</label>
            <input type="text" className="addressInput"  placeholder="Enter your state..." name="state"/>
            <label>Pincode</label>
            <input type="number" className="addressInput" placeholder="Enter your pincode..." name="pincode" />

            <button className="addressButton">Edit Address</button>
        </form>
            {/* <button className="addressLoginButton">Login</button> */}
    </div>
  )
}
