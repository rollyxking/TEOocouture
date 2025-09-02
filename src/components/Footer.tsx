import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

// Reusable motion components
const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
  >
    {children}
  </motion.div>
);

const HoverLink = ({ children, href = "#" }) => (
  <motion.a
    whileHover={{ x: 5 }}
    href={href}
    className="text-[#B2BFAE] hover:text-[#8B7E74] transition-all duration-200"
  >
    {children}
  </motion.a>
);

const SocialIcon = ({ Icon, href = "#" }) => (
  <motion.a
    whileHover={{ scale: 1.1 }}
    href={href}
    className="text-[#B2BFAE] hover:text-[#8B7E74] transition-colors"
  >
    <Icon className="h-6 w-6" />
  </motion.a>
);

const Footer = () => {
  return (
    <footer className="bg-[#253E35] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <FadeIn delay={0.1}>
            <h3 className="text-2xl font-bold text-[#8B7E74] mb-4">
              TEOCUTURE
            </h3>
            <p className="text-[#B2BFAE] mb-6">
              A fashion brand redefining elegance through couture tailoring and stylish ready-to-wear collections.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <SocialIcon key={index} Icon={Icon} />
              ))}
            </div>
          </FadeIn>

          {/* Quick Links */}
          <FadeIn delay={0.2}>
            <h4 className="text-lg font-semibold mb-4 text-[#8B7E74]">Quick Links</h4>
            <ul className="space-y-2">
              {[
                "About Us",
                "Our Story",
                "Collections",
                "Size Guide",
                "Care Instructions",
              ].map((link) => (
                <li key={link}>
                  <HoverLink>{link}</HoverLink>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Customer Service */}
          <FadeIn delay={0.3}>
            <h4 className="text-lg font-semibold mb-4 text-[#8B7E74]">Customer Service</h4>
            <ul className="space-y-2">
              {[
                "Contact Us",
                "Shipping Info",
                "Returns & Exchange",
                "FAQ",
                "Support",
              ].map((link) => (
                <li key={link}>
                  <HoverLink>{link}</HoverLink>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Contact & Newsletter */}
          <FadeIn delay={0.4}>
            <h4 className="text-lg font-semibold mb-4 text-[#8B7E74]">Get in Touch</h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-[#8B7E74]" />
                <span className="text-[#B2BFAE] text-sm">Kwara, Nigeria</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#8B7E74]" />
                <span className="text-[#B2BFAE] text-sm">+234 8105496665</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#8B7E74]" />
                <span className="text-[#B2BFAE] text-sm">
                teocouture@gmail.com
                </span>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h5 className="font-semibold mb-2 text-[#8B7E74]">Newsletter</h5>
              <p className="text-[#B2BFAE] text-sm mb-3">
                Subscribe for updates and exclusive offers
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-[#B2BFAE] text-[#253E35] border border-[#8B7E74] rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#8B7E74] text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#8B7E74] hover:bg-[#6F655C] px-4 py-2 rounded-r-lg transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#253E35]" />
                </motion.button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom Bar */}
        <FadeIn delay={0.5}>
          <div className="border-t border-[#B2BFAE] mt-12 pt-8 flex flex-col justify-between items-center">
            <p className="text-[#B2BFAE] text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} TEOCUTURE. All rights reserved. Made with ❤️ in Nigeria.
            </p>
            <div className="flex space-x-4 text-sm">
              {["Privacy Policy", "Terms of Service"].map((text, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  href="#"
                  className="text-[#B2BFAE] hover:text-[#8B7E74] transition-colors"
                >
                  {text}
                </motion.a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
};

export default Footer;
