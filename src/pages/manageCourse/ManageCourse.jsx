import React, { useState } from 'react'
import '../../../node_modules/bootstrap/dist/css/bootstrap.min.css';
import axios from "axios"
import { Button } from "reactstrap";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Managecourse() {
    const [courses, setcourses] = useState([]);
    React.useEffect( () => {
         axios.get("http://localhost:7080/course").then((response) => {
            setcourses((response.data));
        });
    }, []);
    if (!courses) return null;

    var Removecourse = async (id) => {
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

        await axios.delete(`http://localhost:7080/course/${id}`)
            .then(res => {
                console.log(res);
                console.log(res.data);

                const filteredcourses = courses.filter((item) => item.id !== id);
                setcourses(filteredcourses);
            })
    }


    return (
        <div className='container'>
            <center>
                <table className="table table-light table-bordered table-hover  table-striped">

                    <thead className="table-dark" style={{ textAlign: 'center' }}>
                        <tr>
                            <th scope="col">course id</th>
                            <th scope="col">course_name</th>
                            <th scope="col">description</th>
                            <th scope="col">duration</th>
                            <th scope="col">fees</th>
                            <th scope="col" colSpan={2}>Action</th>
                        </tr>
                    </thead>
                    <tbody style={{ textAlign: 'center' }}>
                        {courses.map((course) => {
                            return <tr key={course
                            .id}>
                                <td key={course.id}>{course.id}</td>
                                <td>{course.name}</td>
                                <td>{course.description}</td>
                                <td>{course.duration}</td>
                                <td>{course.fees}</td>
                                {/* <td>{course.faculty.fname}</td>
                                <td>{course.faculty.lname}</td> */}
                                <td>
                                    <Button
                                        color="success"
                                        outline>
                                            Update
                                    </Button>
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
                                        onClick={() => { Removecourse(course.id) }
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

export default Managecourse
