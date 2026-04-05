// npm install @gsap/react
// npm i gsap

import React from 'react'
import con from '../../assets/contact.png'
import './Contact.css'

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  useGSAP(() => {
    gsap.from('.leftcontact img', {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger:1,
      scrollTrigger: {
        trigger: ".leftcontact img",
        scroll:'body',
        start: "top 80%",   
        end: "top 30%",
        scrub: 2,
      }
    });
    gsap.from('form', {
      x:100,
      opacity: 0,
      duration: 1,
      stagger:1,
      scrollTrigger: {
        trigger: "form",
        scroll:'body',
        start: "top 80%",   
        end: "top 30%",
        scrub: 2,
      }
    });
  })
  return (
    <div id='contact'>
        <div className="leftcontact">
            <img src={con} alt="" />
        </div>
        <div className="rightcontact">
            <form action="https://formspree.io/f/xblnzkez" method='post'>
                <input type="text" name='username' placeholder='enter name'/>
                <input type="email" name='email' placeholder='enter email' />
                <textarea name="message" placeholder='Contact Me'></textarea>
                <input id='btn' type='submit' value="Submit"/>
            </form>
        </div>
    </div>
  )
}

export default Contact