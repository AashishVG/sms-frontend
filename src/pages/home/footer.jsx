import React from 'react'
import { Link } from 'react-router-dom';
import About from './about';
function Foooter() {

    return (<>
        <section className='section footer bg-dark text-white'>
            <div className='container'>
                <div className='row'>
                    <div className='col-md-4'>
                        <h6>About us!</h6>
                        <hr className='hrfooter' />
                        <p className='text-white'>
                            Our name LearnigAdda is coined from the word Learn in Vernacular Languages - LearningAdda teaches students in the user's native language. Years of research have indicated that students learn the most difficult concepts easily when explained in a language they most understand and with images, examples, and practical insights.
                        </p>
                    </div>

                    <div className='col-md-4'>
                        <h6>Quick links</h6>
                        <hr className='hrfooter' />
                        <div><Link to="/home">Home</Link></div>
                        <div><Link to="/about">About</Link></div>
                        <div><Link to="/contact">Contact</Link></div>
                        <div><Link to="/subscribe">Subscribe</Link></div>
                    </div>

                    <div className='col-md-4'>
                        <h6>Contact here:</h6>
                        <hr className='hrfooter' />
                        <div>
                            <p className="text-white mb-1">Rajiv gandhi infotech park, Hinjawadi phase3, Pune 411051</p>
                            <p className="text-white mb-1">+91-36687329</p>
                            <p className="text-white mb-1">+91-36687329</p>
                            <p className="text-white mb-1">Admin@hotmail.com</p>
                        </div>
                    </div>
                    <div className='footercopywrite'>
                        <p>
                            Copyright © 2023 SMS | LearningAdda | Powered by PG_Dac.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    </>)
}

export default Foooter;
