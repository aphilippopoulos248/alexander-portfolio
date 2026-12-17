import './Hero.scss'
import profile_img from '../../assets/AlexProfile.png'
import VideoComponent from '../video/VideoComponent';
import { TypeAnimation } from "react-type-animation";
import AOS from "aos";
import "aos/dist/aos.css"
import { useEffect, useState } from "react"
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Hero = () => {
  const wideScreenThreshold = 1200;
  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth > wideScreenThreshold); // Initialize with the current screen width

  // Detect screen resize to update isWideScreen state
  // Returns true if window.innerWidth superpasses wideScreenThreshold
  useEffect(() => {
    const handleResize = () => {
      setIsWideScreen(window.innerWidth > wideScreenThreshold);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    AOS.init({
      offset: isWideScreen ? -800 : -100,
    })
  }, [isWideScreen])
  return (
    <div id='home' className='hero'>
      <h1 data-aos="fade-up"><span>Welcome!</span></h1>
      <img src={profile_img} alt="" data-aos="fade-up" data-aos-delay="300" />
      <p data-aos="fade-up" data-aos-delay="600">Hello! My name is <span>Alexander Philippopoulos</span>. I'm a <br></br>
        <div className="type-animation">
          <TypeAnimation
            sequence={[
              1000,
              "Software Developer",
              3000,
              "AI Developer",
              3000,
              "Web & Mobile Developer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>
        <br></br> based in the <span>Greater Toronto Area</span>.</p>
      <div className="hero-action">
        <div className="hero-connect" data-aos="fade-right" data-aos-delay="900">
          <AnchorLink className='anchor-link' offset={100} href='#contact'>
            <div onClick={() => setMenu("contact")}>
              Connect With Me
            </div>
          </AnchorLink>
        </div>
        <a href="/Alexander_Philippopoulos_Resume.pdf" target="_blank" rel="noopener noreferrer">
          <div className="hero-resume" data-aos="fade-left" data-aos-delay="900">
            My Resume
          </div>
        </a>
      </div>
    </div>
  )
}

export default Hero