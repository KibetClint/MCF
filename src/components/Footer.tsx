import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-heading text-xl mb-4">PAPI</h3>
            <p className="text-sm opacity-80 leading-relaxed max-w-xs">
              Pre-Teens And Adolescents Performance Institute. Structured training for emotional regulation, discipline, and leadership.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link></li>
              <li><Link to="/programs" className="hover:opacity-100 transition-opacity">Programs</Link></li>
              <li><Link to="/resources" className="hover:opacity-100 transition-opacity">Resources</Link></li>
              <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-lg mb-4">Get In Touch</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>info@papiinstitute.com</li>
              <li>
                <Link to="/parent-brief" className="hover:opacity-100 transition-opacity underline">
                  Download Parent Brief
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center text-xs opacity-60">
          © {new Date().getFullYear()} Pre-Teens And Adolescents Performance Institute. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
