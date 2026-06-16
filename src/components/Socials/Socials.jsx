import "./Socials.css";

import { FaGithub, FaFacebook, FaWhatsapp, FaTwitter, FaEnvelope } from "react-icons/fa";

function Socials(){
  return(
    <div className="socials-container">
      
      <a className="socials-button"
      href="https://www.facebook.com/share/1A54vrEatr/"
      target="_blank"
      ><FaFacebook size={25}/></a>
      
      <a className="socials-button"
      href="https://wa.me/2349167601900"
      target="_blank"
      ><FaWhatsapp size={25}/></a>
      
      <a className="socials-button"
      href="mailto:benjaminchinonso6161@gmail.com"
      target="_blank"
      ><FaEnvelope size={25}/></a>
      
      <a className="socials-button"
      href="https://x.com/Benjamin_6161"
      target="_blank"
      ><FaTwitter size={25}/></a>
      
      <a className="socials-button"
      href="https://github.com/Benjamin-6161"
      target="_blank"
      ><FaGithub size={25}/></a>
      
    </div>
    );
}

export default Socials;