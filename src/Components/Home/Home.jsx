import React from 'react'
import { Typewriter } from 'react-simple-typewriter'
import './Home.css'
import man from '../../assets/man.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'


const Home = () => {

  useGSAP(()=>{
    let tl1 = gsap.timeline();
    tl1.from(".line1",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".line2",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".line3",{
      y:80,
      duration:1,
      opacity:0
    })
    gsap.from(".righthome img",{
      y:200,
      duration:1,
      opacity:0
    })
  })


  return (
    <div id='home'>
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">I'M</div>
          <div className="line2">ROLI GUPTA</div>

          <div className="line3">
            <Typewriter
              words={['WEB DEVELOPER','SOFTWARE DEVELOPER','EDITOR']}
              loop={0}
              cursor
              cursorStyle='|'
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </div>

          <button>HIRE ME</button>
        </div>
      </div>

      <div className="righthome">
        <img src={man} alt="" />
      </div>
    </div>
  )
}

export default Home
