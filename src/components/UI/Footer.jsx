import footerContact from "../../api/footerApi.json";

import { IoCallSharp } from "react-icons/io5";
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";

import { NavLink } from "react-router-dom";

const footerIcon = {
  MdPlace: <MdPlace />,
  IoCallSharp: <IoCallSharp />,
  TbMailPlus: <TbMailPlus />,
};

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container grid grid-three-cols">
        {footerContact.map((curData, index) => {
          const { icon, title, details } = curData;

          return (
            <div className="footer-contact" key={index}>
              <div className="icon">{footerIcon[icon]}</div>

              <div className="footer-contact-text">
                <p>{title}</p>
                <p>{details}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="copyright-area">
        <div className="container-p">
          <div className="grid grid-two-cols">
            <p>© 2026 All Rights Reserved</p>

            <ul className="footer-menu">
              <li>
                <a href="https://www.facebook.com">Socila Media</a>
              </li>
              <li>
                <NavLink to="/Instgram">Instgram</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </div>


{/* <div className="copyright-area">
  <div className="container-p">
    <div className="grid grid-two-cols">
      <p>© 2026 All Rights Reserved</p>

      <ul className="footer-menu">
        <li>
          <a 
            href="https://www.facebook.com/manoj.yadav.39240" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Facebook
          </a>
        </li>

        <li>
          <a 
            href="https://www.instagram.com/mn_manoj00?igsh=cTN1NjM1bWhjMm9r" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </li>

        <li>
          <a 
            href="https://www.tiktok.com/@mn_manoj2001?_r=1&_t=ZS-94HH7cyEKrU" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            TikTok
          </a>
        </li>
      </ul>
    </div>
  </div>
</div> */}


    </footer>
  );
};

export default Footer;
