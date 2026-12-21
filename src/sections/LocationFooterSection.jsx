import { Link } from "react-router-dom";

const LocationFooterSection = () => {
  return (
    <section id="footer" className="footer-section">
      {/* <img
        src="/images/footer-dip.png"
        alt=""
        className="w-full object-cover -translate-y-1"
      /> */}

      <div className="w-full relative pt-10 px-4 sm:px-6 md:px-8 flex flex-col justify-between">

        {/* Location Maps Section */}
        <div className="mt-0 grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 px-0 sm:px-4 md:px-10">
          {/* Office Location */}
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-serif text-milk">Office Location</h3>
            <div className="w-full h-64 sm:h-80 rounded-xl overflow-hidden border border-milk/20 shadow-lg">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://maps.google.com/maps?q=Greenrich+Group+Kokapet+Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
                frameBorder="0" 
                scrolling="no" 
                marginHeight="0" 
                marginWidth="0"
                className="filter grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
            <p className="text-milk/80 text-base sm:text-lg font-light leading-relaxed">
              <strong className="block text-milk font-medium mb-1">Greenrich Group</strong>
              10th Floor, One Golden Mile,<br />
              Golden Mile Rd, Kokapet, Hyderabad - 500075
            </p>
          </div>

          {/* Site Location */}
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-serif text-milk">Site Location</h3>
            <div className="w-full h-64 sm:h-80 rounded-xl overflow-hidden border border-milk/20 shadow-lg">
              <iframe
                width="100%"
                height="100%"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3813.1979273119973!2d78.49212777629737!3d17.111841983729047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbaffeac95366f%3A0x58ac30369d1f2ec3!2sAarunya%20Villas%20%7C%20Site%20office!5e0!3m2!1sen!2sin!4v1778307387077!5m2!1sen!2sin"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                allowFullScreen
                // loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="filter grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
            <p className="text-milk/80 text-base sm:text-lg font-light leading-relaxed">
              <strong className="block text-milk font-medium mb-1">Aarunya Villas</strong>
              Greenrich Highlands, Thummaloor,<br />
              Hyderabad, Telangana 501359 (Near ORR Exit-14)
            </p>
          </div>
        </div>

        <div className="copyright-box mt-20 sm:mt-28">
          {/* The final row with copyright and legal links. */}
          <p>
            Copyright © 2025 Greenrich Highlands - Aarunya Villas - All Rights
            Reserved
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 md:gap-7">
            <Link to="/blog" className="hover:underline hover:text-white transition-colors cursor-pointer">Blog</Link>
            <Link to="/privacy-policy" className="hover:underline hover:text-white transition-colors cursor-pointer">Privacy Policy</Link>
            <a href="#" className="hover:underline hover:text-white transition-colors cursor-pointer">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationFooterSection;
