import { Mail, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer>
      <div className="footer-main container">
        <div className="footer-brand">
          <div className="brand">
            <span className="brand-symbol">L</span>
            <span>LUMIÈRE</span>
          </div>
          <p>
            A quiet luxury hotel in Kolkata, where thoughtful design meets
            genuinely warm hospitality.
          </p>
          <div className="socials">
        
            <a href="mailto:stay@lumierehotel.com">
              <Mail size={17} />
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/rooms">Rooms & Suites</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Visit</h4>
          <span>14 Park Avenue</span>
          <span>Kolkata, India</span>
          <span>+91 33 4000 8800</span>
          <span>stay@lumierehotel.com</span>
        </div>
        <div>
          <h4>Plan your stay</h4>
          <p>Seasonal offers, new experiences and stories from Lumière.</p>
          <Link className="footer-link" to="/rooms">
            Find your room <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom container">
        <span>© 2026 Lumière Hotel</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  );
}
