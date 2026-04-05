import React, { useRef } from 'react';
import './About.css';
import Card from '../Card/Card';
import mern from '../../assets/mern.png';
import java from '../../assets/java.png';
import dsa from '../../assets/dsa.png';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef();

  useGSAP(() => {
    gsap.from('.circle', {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger:1,
      scrollTrigger: {
        trigger: ".circle",
        scroll:'body',
        start: "top 60%",   
        end: "top 30%",
        scrub: 2,
      }
    });
    gsap.from('.line', {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger:1,
      scrollTrigger: {
        trigger: ".line",
        scroll:'body',
        start: "top 60%",   
        end: "top 30%",
        scrub: 2,
      }
    });
    gsap.from('.about-details h1', {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger:1,
      scrollTrigger: {
        trigger: ".about-details h1",
        scroll:'body',
        start: "top 60%",   
        end: "top 30%",
        scrub: 2,
      }
    });
    gsap.from('.about-details ul', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger:1,
      scrollTrigger: {
        trigger: ".about-details ul",
        scroll:'body',
        start: "top 60%",   
        end: "top 30%",
        scrub: 2,
      }
    });
    gsap.from('.rightabout', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger:1,
      scrollTrigger: {
        trigger: ".rightabout",
        scroll:'body',
        start: "top 60%",   
        end: "top 30%",
        scrub: 2,
        
      }
    });
  });

  return (
    <div id="about" ref={aboutRef}>
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>

        <div className="about-details">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul id="tit">
              <li><span>NAME</span>: ROLI GUPTA</li>
              <li><span>AGE</span>: 19 YEARS</li>
              <li><span>GENDER</span>: FEMALE</li>
              <li><span>LANGUAGE KNOWN</span>: ENGLISH, HINDI</li>
            </ul>
          </div>

          <div className="eduaction">
            <h1>Education</h1>
            <ul>
              <li><span>DEGREE</span>: BCA</li>
              <li><span>BRANCH</span>: COMPUTER SCIENCE</li>
              <li><span>CGPA</span>: 8.5</li>
            </ul>
          </div>

          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>MERN STACK WEB DEVELOPER</li>
              <li>JAVA</li>
              <li>DSA</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="rightabout">
        <Card title="MERN STACK WEB DEVELOPER" image={mern} />
        <Card title="JAVA" image={java} />
        <Card title="DSA" image={dsa} />
      </div>
    </div>
  );
};

export default About;
