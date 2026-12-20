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

function Course() {
    return (
        <>
            <section className='py-4 bg-info'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-4 my-auto'>
                            <h4>Courses</h4>
                        </div>
                        <div className='col-md-8 my-auto'>
                            <h6 className='float-end'>
                                LearningAdda
                            </h6>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section bg-c-light border-bottom'>
                <div className='container'>
                    <h5 className='main-heading'>Welcome to LearningAdda</h5>
                    <div className='underline coursepageunderline'></div>
                    <div className='courseintro'>
                        <p>Welcome to our website! Here, you'll find a wide range of courses designed to help you develop the skills you need to succeed in today's fast-paced, ever-changing technical landscape. Whether you're an aspiring developer, a seasoned IT professional, or simply looking to expand your technical knowledge, we have something for you. <br /><br />

                        Our courses cover a variety of topics, including programming languages, software development methodologies, cloud computing, data analytics, cybersecurity, and much more. We pride ourselves on providing high-quality instruction from experienced professionals who are passionate about their fields and dedicated to helping you achieve your goals. <br /><br />

                        Whether you're looking to learn a new skill, enhance your existing knowledge, or prepare for a certification exam, our courses provide a comprehensive, hands-on learning experience that will equip you with the tools and techniques you need to succeed. With our flexible scheduling options and online learning platform, you can learn at your own pace and on your own schedule, making it easier than ever to achieve your goals. <br />

                        So why wait? Browse our course offerings today and start your journey towards technical mastery!</p></div>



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
                </div>
            </section>
            <Foooter />

        </>
    )
}

export default Course
