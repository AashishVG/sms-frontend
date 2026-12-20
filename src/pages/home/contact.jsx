import React from 'react'
import '../../../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../../../node_modules/bootstrap/dist/js/bootstrap.bundle.js';
import './App.css'


 function Contact() {
    return (
        <div>
            <section className='py-4 bg-info'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-4 my-auto'>
                            <h4>Contact Us</h4>
                        </div>
                        <div className='col-md-8 my-auto'>
                            <h6 className='float-end'>
                                Welcome!
                            </h6>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className='contactsection'>
                    <div className='container'>
                        <div className='card-shadow'>
                            <div className='card-body'>
                                <div className='row'>
                                    <div className='col-md-6'>
                                        <h6>Contact Form</h6>
                                        <hr />
                                        <form>
                                        <div className='form-group'>
                                            <label className='form-group'>Fullname:</label>
                                            <input type="{text}" className='form-control' placeholder='Enter full name' />
                                        </div>

                                        <div className='form-group'>
                                            <label className='form-group'>Phone no:</label>
                                            <input type={"number"} className='form-control' />
                                        </div>

                                        <div className='form-group'>
                                            <label className='form-group'>Email:</label>
                                            <input type="{email}" className='form-control' />
                                        </div>

                                        <div className='form-group'>
                                            <label className='form-group'>Message:</label>
                                            <input type={"text"} className='form-control' />
                                        </div>

                                        <div className='form-group py-3'>
                                            <input type={"submit"} className='btn btn-success shadow w-100' />
                                        </div>
                                        </form>
                                    </div>
                                    <div className='col-md-6 border-start'>
                                        <h5 className='main-heading'>Address:</h5>
                                        <div className='underline'></div>
                                        <p>Rajiv gandhi infotech park, Hinjawadi phase3, Pune 411051</p>
                                        <p>+91-36687329</p>
                                        <p>+91-36687329</p>
                                        <p>Admin@hotmail.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact;