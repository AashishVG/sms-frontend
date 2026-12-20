import React from 'react';
import '../../../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../../../node_modules/bootstrap/dist/js/bootstrap.bundle.js';
import img1 from './image/img1.jpg'
import img2 from './image/img2.jpg'
import img3 from './image/img3.jpg'
import './App.css'

function Slider() {
  return (<>
    <div id="carouselExampleDark" className="carousel carousel-dark slide">
      <div class="carousel-indicators">
        <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
      </div>
      <div class="carousel-inner">
        <div class="carousel-item active" data-bs-interval="10000">
          <img src={img1} class="d-block w-100" alt="..." className='carouselsize'/>
          <div className="carousel-caption d-none d-md-block">
            <div className='slidetext'>
              <h5>LIVE TRAINING</h5>
              <p className='slidetext'>COURSES DESIGNED FOR CONTINUOUS LEARNING TO EXCELL IN ANY FIELD.</p>
           </div>

          </div>
        </div>
        <div class="carousel-item" data-bs-interval="2000">
          <img src={img2} class="d-block w-100 " alt="..." className='carouselsize'/>
          <div class="carousel-caption d-none d-md-block">
          <div className='slidetext'>
              <h5>DIGITAL LIBRARY</h5>
              <p className='slidetext'>FRIENDLY ENVIRONMENT THAT ENABLES LEARNING AND ADVANCEMENT OF KNOWLEDGE.</p>
           </div>
          </div>
        </div>
        <div class="carousel-item">
          <img src={img3} class="d-block w-100" alt="..." className='carouselsize'/>
          <div class="carousel-caption d-none d-md-block">
          <div className='slidetext'>
              <h5>DOUBT RESOLUTION</h5>
              <p className='slidetext'>A PLATFORM TO HELP YOU PRACTICE, COMPETE & GET READY FOR INTERVIEWS.</p>
           </div>
          </div>
        </div>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </div>
  </>);
}

export default Slider;