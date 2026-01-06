import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaPaperPlane,
} from "react-icons/fa";

import footerBg from "../../../assets/kids-photography 1.png"; 
import logo from "../../../assets/TT LogoTT Logo 1.png";

export default function Footer() {
  return (
    <footer className="relative text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src={footerBg}
          alt="footer background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo & Description */}
        <div>
          <Image src={logo} alt="TinyTales" width={140} />
          <p className="text-sm text-gray-300 mt-4 leading-6">
            Ipsam in eos qui consequatur ab cum maxime.
            Soluta dolor que ipsam in eos qui consequatur ab cum maxime.
          </p>
        </div>

        {/* Let Us Help */}
        <div>
          <h3 className="font-semibold mb-4">Let Us Help</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>My Account</li>
            <li>FAQs</li>
            <li>Categories</li>
            <li>All Products</li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="font-semibold mb-4">Policies</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>Refund Policy</li>
            <li>About Us</li>
            <li>Cancellation Policy</li>
            <li>Terms and Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Send Email */}
        <div>
          <h3 className="font-semibold mb-4">Send Email</h3>

          <div className="flex bg-white rounded-full overflow-hidden mb-6">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-4 py-3 text-black outline-none"
            />
            <button className="bg-[#C4A29A] px-6 text-sm font-medium">
              Send
            </button>
          </div>

          <h4 className="font-medium mb-3">Follow Us</h4>
          <div className="flex gap-4 text-lg">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaLinkedinIn />
            <FaWhatsapp />
            <FaPaperPlane />
          </div>
        </div>
      </div>
    </footer>
  );
}
