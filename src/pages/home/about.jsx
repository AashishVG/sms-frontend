import React from 'react'
import Visionmission from './visionmission';
import '../../../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../../../node_modules/bootstrap/dist/js/bootstrap.bundle.js';
import './App.css'
import Foooter from './footer';

 function About() {
  return (
    <div>
        <section className='py-4 bg-info'>
            <div className='container'>
                <div className='row'>
                    <div className='col-md-4 my-auto'>
                        <h4>About Us</h4>
                    </div>
                    <div className='col-md-8 my-auto'>
                    <h6 className='float-end'>
                            Welcome!
                        </h6>
                    </div>
                </div>
            </div>
        </section>

        <section className='section bg-c-light border-bottom'>
            <div className='container'>
                <h5 className='main-heading'>LearningAdda</h5>
                <div className='underline'></div>
                <h3 className='Tagline'>Learn Anytime, Anywhere In Any Language For Free</h3>
                <p> Our name LearnigAdda is coined from the word Learn in Vernacular Languages - LearningAdda teaches students in the user's native language. Years of research have indicated that students learn the most difficult concepts easily when explained in a language they most understand and with images, examples, and practical insights.</p>
                <p>Learningadda was founded in 2016 to bridge the knowledge gap between colleges and industry. Founded by Ankush Singla, Kannu Mittal and Dhawal Parate, LearningAdda boasts of world-class teaching faculty and a state-of-art learning platform for Coding education with faculty alumni of IIT, Stanford, IIIT and Facebook. LearningAdda teaches 17+ Programming courses in Foundation,l Advanced, Data & Development courses such as Machine Learning, Data Science, Web Development, Android and more. Today, Coding Ninjas ecosystem comprises of 40,000+ students and alumni, 1000+ Campus Ambassadors, 2000+ Teaching Assistants, and 150+ employees.</p>

            </div>
        </section>

        <Visionmission />
        <Foooter />
    </div>
  )
}
export default About;
