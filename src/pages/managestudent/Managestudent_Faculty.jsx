import React, { useState } from 'react'
import '../../../node_modules/bootstrap/dist/css/bootstrap.min.css';
import axios from "axios"
import { Button } from "reactstrap";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from 'react-router-dom';
// import UpdateStudent from './UpdateStudent';

function Managestud() {
    const [student, setstudent] = useState([]);
    React.useEffect( () => {
         axios.get("http://localhost:7080/student").then((response) => {
            setstudent((response.data));
            // console.log(student)
        });
    }, []);
    if (!student) return null;

    // var UpdateStud = (id) =>{
    //     <UpdateStudent sid={id} />
    // }

    var RemoveStud = async (id) => {
        toast.warn('One row deleted!', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        // var filteredstudent = student.filter((fid) => {
        //     return fid.id !== sid;
        // })

        await axios.delete(`http://localhost:7080/student/${id}`)
            .then(res => {
                console.log(res);
                console.log(res.data);

                const filteredstudent = student.filter((item) => item.id !== id);
                setstudent(filteredstudent);
            })
    }


    return (
        <div className='container'>
            <center>
                <table className="table table-light table-bordered table-hover  table-striped">

                    <thead className="table-dark" style={{ textAlign: 'center' }}>
                        <tr>
                            <th scope="col">Student id</th>
                            <th scope="col">username</th>
                            <th scope="col">fname</th>
                            <th scope="col">lname</th>
                            <th scope="col">email</th>
                            <th scope="col">contact</th>
                            <th scope="col">course</th>
                            <th scope="col" colSpan={2}>Action</th>
                        </tr>
                    </thead>
                    <tbody style={{ textAlign: 'center' }}>
                        {student.map((stud) => {
                            return <tr key={stud.id}>
                                <td key={stud.id}>{stud.id}</td>
                                <td>{stud.username}</td>
                                <td>{stud.fname}</td>
                                <td>{stud.lname}</td>
                                <td>{stud.email}</td>
                                <td>{stud.contact}</td>
                                <td>{stud.course}</td>
                                <td>
                                    <Link to={`/faculty/manage?student=${stud.id}`}>
                                    <Button
                                        color="success"
                                        outline>
                                            Update
                                    </Button>
                                    </Link>
                                </td>
                                <td>
                                    <ToastContainer
                                        position="top-right"
                                        autoClose={2000}
                                        hideProgressBar={false}
                                        newestOnTop={false}
                                        closeOnClick
                                        rtl={false}
                                        pauseOnFocusLoss
                                        draggable
                                        pauseOnHover
                                        theme="dark" />
                                    <Button
                                        color="danger"
                                        outline
                                        onClick={() => { RemoveStud(stud.id) }
                                        }>
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        }
                        )}
                    </tbody>
                </table>
            </center>
        </div>
    )
}

export default Managestud
