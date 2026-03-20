import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-heading text-2xl tracking-[0.1em] mb-4 text-cream">
              Shah Nihalchand Padamchand
            </h3>
            <p className="font-body text-sm text-cream/70 leading-relaxed max-w-xs">
              Crafting timeless fabrics since 1974. Based in Pali, Rajasthan — where tradition meets excellence.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] uppercase mb-6 text-gold">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/fabrics", label: "Our Fabrics" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-body text-sm text-cream/70 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] uppercase mb-6 text-gold">
              Contact
            </h4>
            <div className="flex flex-col gap-3 font-body text-sm text-cream/70">
              <span>Pali, Rajasthan, India</span>
              <span>+91 98765 43210</span>
              <span>info@shahnihalchand.com</span>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-12 pt-8 text-center">
          <p className="font-body text-xs text-cream/50 tracking-wider">
            © {new Date().getFullYear()} Shah Nihalchand Padamchand. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
