import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-10 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading text-lg sm:text-xl mb-3">My Child my Friend</h3>
            <p className="text-xs sm:text-sm opacity-80 leading-relaxed max-w-xs">
              Structured training for emotional regulation, discipline, and leadership development for adolescents aged 12–15.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-base sm:text-lg mb-3">Quick Links</h4>
            <ul className="space-y-1.5 text-xs sm:text-sm opacity-80">
              <li><Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link></li>
              <li><Link to="/programs" className="hover:opacity-100 transition-opacity">Programs</Link></li>
              <li><Link to="/donations" className="hover:opacity-100 transition-opacity">Donations</Link></li>
              <li><Link to="/resources" className="hover:opacity-100 transition-opacity">Resources</Link></li>
              <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-base sm:text-lg mb-3">Get In Touch</h4>
            <ul className="space-y-1.5 text-xs sm:text-sm opacity-80">
              <li>info@mychildmyfriend.com</li>
              <li>
                <Link to="/parent-brief" className="hover:opacity-100 transition-opacity underline">
                  Download Parent Brief
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-5 text-center text-xs opacity-60">
          © {new Date().getFullYear()} My Child my Friend. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
