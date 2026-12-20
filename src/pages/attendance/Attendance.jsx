import { Typography } from "antd"
import axios from "axios";
import React, { useContext, useState } from 'react'
import Table from 'react-bootstrap/Table';
import { Context } from "../../context/Context";


function Attendance() {
    const [student, setstudent] = useState([]);
    const [userid,setuserid]=useState("");
    const {user}=useContext(Context)
    React.useEffect(() => {
        axios.get(`http://localhost:7080/attendance/student/${user.id}`).then((response) => {
            setstudent((response.data));
           setuserid((response.data.student))
        });
    }, []);
    console.log(student)
    return (<div className='container' style={{marginTop:"60px"}}>
    <center>
        <table className="table table-light table-bordered table-hover table-striped">

            <thead className="table-dark" style={{ textAlign: 'center' }}>
                <tr>
                    <th scope="col">Assessment Id</th>
                    <th scope="col">Date</th>
                    <th scope="col">Duration</th>
                    <th scope="col">Status</th>
                    <th scope="col">Student Id</th>
                   
                </tr>
            </thead>
            <tbody style={{ textAlign: 'center' }}>
                {student.map(stud => (
                     <tr key={stud.id}>
                        <td key={stud.id}>{stud.id}</td>
                        <td>{stud.date}</td>
                        <td>{stud.duration}</td>
                        <td>{stud.status}</td>
                        <td>{stud.id}</td>
                    </tr>
                )
                )}
            </tbody>
        </table>
    </center>
</div>);
}
export default Attendance