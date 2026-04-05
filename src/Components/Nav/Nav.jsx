import React, { useRef } from "react";
import "./Nav.css";
import { Link } from "react-scroll";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Nav = () => {
  const navRef = useRef();
  const menu = useRef();
  const mobile = useRef();

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".logo", {
        y: -100,
        opacity: 0,
        duration: 1
      });

      tl.from(".desktopMenu li", {
        y: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.2
      });
    }, navRef); // IMPORTANT: scope ko nav ke andar kar diya
  });

  return (
    <div className="nav" id="kam" ref={navRef}>
      <h1 className="logo">PORTFOLIO</h1>

      <ul className="desktopMenu">
        <Link to="home" spy={true} smooth={true} duration={500}><li>Home</li></Link>
        <Link to="about" spy={true} smooth={true} duration={500}><li>About</li></Link>
        <Link to="projects" spy={true} smooth={true} duration={500}><li>Projects</li></Link>
        <Link to="contact" spy={true} smooth={true} duration={500}><li>Contact</li></Link>
      </ul>

      <div
        className="hamburger"
        ref={menu}
        onClick={() => {
          mobile.current.classList.toggle("activemobile");
          menu.current.classList.toggle("activeham");
        }}
      >
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>

      <ul className="mobileMenu" ref={mobile}>
        <Link to="home" smooth={true} duration={500}><li>Home</li></Link>
        <Link to="about" smooth={true} duration={500}><li>About</li></Link>
        <Link to="projects" smooth={true} duration={500}><li>Projects</li></Link>
        <Link to="contact" smooth={true} duration={500}><li>Contact</li></Link>
      </ul>
    </div>
  );
};

export default Nav;
