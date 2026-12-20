import React from 'react';
import '../../../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../../../node_modules/bootstrap/dist/js/bootstrap.bundle.js';
import './App.css';
import Slider from './slider';
import { Link } from 'react-router-dom';
import Visionmission from './visionmission';
import javacourse from './image/javacourse.jpg';
import reactjs from './image/ReactJS.jpg';
import mysql from './image/mysql.jpg';
import msnet from './image/msnet.jpg';
import devop from './image/devop.png';
import mern from './image/mern.jpg';
import Foooter from './footer';
// import footer from './footer';

function Home() {
    return (<>
        <Slider />
        <div>
            <section className='homesection'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12 text-center'>
                            <h3 className='main-heading'>A One stop Platform</h3>
                            <div className='underline mx-auto'></div>
                            <p>
                                A place for aspiring and experienced programmers to prepare for tech interviews, practice problems, compete in challenges, discuss and stay up to date with the latest developments in the tech world.
                                Our expert designed curated guided paths will help you save time and energy to figure out which coding questions to be solved and give you a perfect sequence to maximise your learning experience.
                            </p>

                            <Link to="/about" className='btn btn-warning shadow btnhome'>Read More..</Link>
                            {/* <a href="/course"> <input type={'button'} value={"Read More.."} className='btn btn-warning shadow btnhome'></input> </a> */}
                        </div>
                    </div>
                </div>
            </section>
            <Visionmission />

            {/* {services} */}
            <section className='homesection border-top'>
                        <div className='container'>
                            <div className='row'>
                                <div className='col-md-12 text-center'>
                                    <h3 className='main-heading'>Our Courses</h3>
                                    <div className='underline mx-auto'></div>
                                </div>

                                <div className='col-md-4 text-center'>
                                    <div className='card-shadow'>
                                        <img src={javacourse} className='w-100 border-bottom courseimage' alt="service1" />
                                        <div className='card-body'>
                                            <h6>Java</h6>
                                            <div className='underline mx-auto'></div>
                                            <p>
                                                This Java course will provide you with a strong understanding of basic Java programming elements and data abstraction using problem representation and the object-oriented framework
                                            </p>
                                            <Link to="/course" className='btn btn-info shadow btnhome'>Read More..</Link>
                                        </div>
                                    </div>
                                </div>

                                <div className='col-md-4 text-center'>
                                    <div className='card-shadow'>
                                        <img src={mern} className='w-100 border-bottom courseimage' alt="service1" />
                                        <div className='card-body'>
                                            <h6>Mern Stack</h6>
                                            <div className='underline mx-auto'></div>
                                            <p>
                                                Curious about how MongoDB, Express, React, and Node.js, or MERN, work together, and how to build a full-stack application with the MERN stack? In this course, our instructor shows you how.
                                            </p>
                                            <Link to="/course" className='btn btn-info shadow btnhome'>Read More..</Link>
                                        </div>
                                    </div>
                                </div>

                                <div className='col-md-4 text-center'>
                                    <div className='card-shadow'>
                                        <img src={reactjs} className='w-100 border-bottom courseimage' alt="service1" />
                                        <div className='card-body'>
                                            <h6>ReactJS</h6>
                                            <div className='underline mx-auto'></div>
                                            <p>
                                                In this React course, you'll build powerful interactive applications with one of the most popular JavaScript libraries.ReactJS is a declarative, efficient, and flexible JavaScript library for building reusable UI components.
                                            </p>
                                            <Link to="/course" className='btn btn-info shadow btnhome'>Read More..</Link>
                                        </div>
                                    </div>
                                </div>

                                <div className='col-md-4 text-center'>
                                    <div className='card-shadow'>
                                        <img src={mysql} className='w-100 border-bottom courseimage' alt="service1" />
                                        <div className='card-body'>
                                            <h6>MySql</h6>
                                            <div className='underline mx-auto'></div>
                                            <p>
                                                In this course you can learn the fundamental basics of data management with SQL and MySQL. Learn everything that you will need to make queries with the most popular data manipulating programming language - SQL.
                                            </p>
                                            <Link to="/course" className='btn btn-info shadow btnhome'>Read More..</Link>
                                        </div>
                                    </div>
                                </div>

                                <div className='col-md-4 text-center'>
                                    <div className='card-shadow'>
                                        <img src={msnet} className='w-100 border-bottom courseimage' alt="service1" />
                                        <div className='card-body'>
                                            <h6>Ms .Net</h6>
                                            <div className='underline mx-auto'></div>
                                            <p>
                                                Master the fundamentals of .NET programming and learn how to create .NET projects with this .NET Programming Certification Course. You'll get introduced to the .NET space and coding with C# including Visual Studio and WinForms.
                                            </p>
                                            <Link to="/course" className='btn btn-info shadow btnhome'>Read More..</Link>
                                        </div>
                                    </div>
                                </div>

                                <div className='col-md-4 text-center'>
                                    <div className='card-shadow'>
                                        <img src={devop} className='w-100 border-bottom courseimage' alt="service1" />
                                        <div className='card-body'>
                                            <h6>DevOps</h6>
                                            <div className='underline mx-auto'></div>
                                            <p>
                                                DevOps skills are in demand! DevOps skills are expected to be one of the fastest-growing skills in the workforce..The goal of DevOps is to increase an organization’s speed when it comes to delivering applications and services.
                                            </p>
                                            <Link to="/course" className='btn btn-info shadow btnhome'>Read More..</Link>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </section>

            <Foooter />
        </div>
    </>);
}

export default Home;