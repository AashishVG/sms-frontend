import React, { useState } from 'react'
import '../../../node_modules/bootstrap/dist/css/bootstrap.min.css';
import axios from "axios"
import { Button } from "reactstrap";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from 'react-router-dom';
// import Updatefaculty from './Updatefaculty';

function Managefacultys() {
    const [faculty, setfaculty] = useState([]);
    React.useEffect( () => {
         axios.get("http://localhost:7080/faculty").then((response) => {
            setfaculty((response.data));
            // console.log(faculty)
        });
    }, []);
    if (!faculty) return null;

    // var Updatefacultys = (id) =>{
    //     <Updatefaculty sid={id} />
    // }

    var Removefacultys = async (id) => {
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
        // var filteredfaculty = faculty.filter((fid) => {
        //     return fid.id !== sid;
        // })

        await axios.delete(`http://localhost:7080/faculty/${id}`)
            .then(res => {
                console.log(res);
                console.log(res.data);

                const filteredfaculty = faculty.filter((item) => item.id !== id);
                setfaculty(filteredfaculty);
            })
    }


    return (
        <div className='container'>
            <center>
                <table className="table table-light table-bordered table-hover  table-striped">

                    <thead className="table-dark" style={{ textAlign: 'center' }}>
                        <tr>
                            <th scope="col">faculty id</th>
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
                        {faculty.map((facultys) => {
                            return <tr key={facultys.id}>
                                <td>{facultys.id}</td>
                                <td>{facultys.username}</td>
                                <td>{facultys.fname}</td>
                                <td>{facultys.lname}</td>
                                <td>{facultys.email}</td>
                                <td>{facultys.contact}</td>
                                <td>{facultys.course}</td>
                                <td>
                                <Link to={`/admin/manage?faculty=${facultys.id}`}>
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
                                        onClick={() => { Removefacultys(facultys.id) }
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

export default Managefacultys
