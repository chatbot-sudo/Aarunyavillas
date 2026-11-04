import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import LocationFooterSection from "../sections/LocationFooterSection";
import useSeo from "../hooks/useSeo";

const PrivacyPolicyPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSeo({
    title: "Privacy Policy | Aarunya Villas",
    description: "Official Privacy Policy for Aarunya Villas. Learn how we collect, use, store, and protect your information, and our DND/NDNC communication policy.",
  });

  return (
    <div className="min-h-screen w-full bg-[#1b2e1b] text-milk flex flex-col justify-between overflow-x-hidden selection:bg-light-brown selection:text-dark-brown">
      {/* Top Header */}
      <header className="fixed top-0 left-0 w-full z-50 p-4 sm:p-6 flex justify-between items-center pointer-events-none">
        <Link
          to="/"
          className="pointer-events-auto bg-milk/80 backdrop-blur-md shadow-sm rounded-md p-2 sm:p-2.5 transition-transform hover:scale-105"
        >
          <img
            src="/aarunya.svg"
            alt="Aarunya Villas"
            className="w-16 sm:w-20 md:w-24 h-auto cursor-pointer"
          />
        </Link>

        <button
          onClick={() => navigate("/")}
          className="pointer-events-auto flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white px-4 sm:px-6 py-2.5 rounded-full transition-all duration-300 cursor-pointer"
        >
          ← Back to Home
        </button>
      </header>

      {/* Main Content */}
      <main className="relative pt-28 sm:pt-36 md:pt-44 pb-20 px-4 sm:px-6 md:px-12 lg:px-20 max-w-5xl mx-auto w-full">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-light-brown/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10">
          <span className="inline-block text-light-brown text-xs sm:text-sm uppercase tracking-[0.35em] font-semibold mb-3">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-white mb-4">
            Privacy Policy – Aarunya Villas
          </h1>
          <p className="text-white/60 text-xs sm:text-sm mb-10 pb-6 border-b border-white/15 flex flex-wrap items-center justify-between gap-2">
            <span>Website: <a href="https://www.aarunyavillas.com/" target="_blank" rel="noopener noreferrer" className="text-light-brown hover:underline">https://www.aarunyavillas.com/</a></span>
            <span>Effective Date: November 2025</span>
          </p>

          <div className="space-y-10 text-white/85 text-sm sm:text-base leading-relaxed font-paragraph">
            {/* 1. Introduction */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                1. Introduction
              </h2>
              <p>Welcome to Aarunya Villas.</p>
              <p>
                At Aarunya Villas, we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website, submit an enquiry, request property details, or interact with our representatives.
              </p>
              <p>
                By using our website, you acknowledge this Privacy Policy. Where consent is required, we will request it separately.
              </p>
            </section>

            {/* 2. Information We Collect */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                2. Information We Collect
              </h2>
              <p>
                When you voluntarily contact us through email, telephone, WhatsApp, or an enquiry form available on our website, we may collect personal information such as:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-white/80">
                <li>Full name</li>
                <li>Email address</li>
                <li>Mobile or telephone number</li>
                <li>Property preferences and enquiry details</li>
                <li>Other information voluntarily provided by you</li>
              </ul>
              <p className="text-white/75 text-xs sm:text-sm pt-1">
                You may browse our website without submitting your personal contact information. However, certain website features may collect basic technical information, such as browser details, IP address, and website usage data.
              </p>
            </section>

            {/* 3. How We Use Your Information */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                3. How We Use Your Information
              </h2>
              <p>The personal information you provide may be used for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-white/80">
                <li>Responding to your enquiries and requests.</li>
                <li>Providing details about Aarunya Villas, including property availability, pricing, floor plans, amenities, and project updates.</li>
                <li>Scheduling property visits, consultations, and follow-up communications.</li>
                <li>Sharing promotional offers, new launches, and other relevant real estate information when you have provided the necessary consent.</li>
                <li>Improving our website, customer service, and overall user experience.</li>
                <li>Complying with applicable legal and regulatory requirements.</li>
              </ul>
            </section>

            {/* 4. Customer Consent and DND/NDNC Communication Policy */}
            <section className="space-y-4 p-6 sm:p-8 rounded-2xl bg-white/5 border border-light-brown/40 backdrop-blur-sm">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-light-brown">
                4. Customer Consent and DND/NDNC Communication Policy
              </h2>
              <p>
                When you voluntarily submit an enquiry through our website, we may retain your submitted contact information to respond to your request and provide relevant information about Aarunya Villas.
              </p>
              <p>
                Where you expressly consent to receive promotional communications, you authorize Aarunya Villas, its authorized representatives, and its appointed service providers to contact you through:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-white/80">
                <li>Telephone calls</li>
                <li>SMS</li>
                <li>Email</li>
                <li>WhatsApp messages or calls</li>
              </ul>
              <p>
                These communications may include property information, project updates, promotional offers, pricing details, site visit arrangements, and other relevant services associated with Aarunya Villas.
              </p>
              
              <div className="pt-2 border-t border-white/10 space-y-2">
                <h3 className="font-bold text-white text-base uppercase tracking-wider">
                  Do Not Disturb (DND/NDNC) Consent:
                </h3>
                <p className="text-white/85">
                  If your mobile number is registered under the National Do Not Call (NDNC) or Do Not Disturb (DND) registry, your explicit consent may permit Aarunya Villas and its authorized representatives to contact you regarding the purposes for which you have provided consent, subject to applicable Telecom Regulatory Authority of India (TRAI) regulations and required consent verification or registration procedures.
                </p>
                <p className="text-white/75 text-xs sm:text-sm">
                  Providing contact information alone does not constitute unrestricted consent to receive promotional communications.
                </p>
                <p className="text-white/85 text-xs sm:text-sm">
                  You may withdraw your consent to promotional communications at any time by contacting us through the details provided in this Privacy Policy or through an available opt-out mechanism.
                </p>
              </div>
            </section>

            {/* 5. Information Sharing and Confidentiality */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                5. Information Sharing and Confidentiality
              </h2>
              <p>Aarunya Villas respects the confidentiality of your personal information.</p>
              <p>
                We may share relevant information with authorized sales representatives, customer relationship management providers, marketing service providers, and other service partners assisting us with your enquiries or communications.
              </p>
              <p>
                Such sharing will be limited to legitimate business purposes and subject to appropriate confidentiality and data protection requirements.
              </p>
              <p>
                We do not sell your personal information to unrelated third parties for their independent marketing purposes.
              </p>
              <p>
                We may also disclose information where required by applicable law or a competent legal authority.
              </p>
            </section>

            {/* 6. Cookies and Website Analytics */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                6. Cookies and Website Analytics
              </h2>
              <p>
                Our website may use cookies and similar technologies to improve website functionality, understand visitor preferences, analyse website traffic, and enhance user experience.
              </p>
              <p>
                You may manage or disable cookies through your browser settings, although certain website features may not function as intended.
              </p>
            </section>

            {/* 7. Data Security and Retention */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                7. Data Security and Retention
              </h2>
              <p>
                We take reasonable technical and organizational measures to protect the personal information collected through our website against unauthorized access, misuse, loss, or disclosure.
              </p>
              <p>
                We retain personal information only for as long as reasonably necessary for the purposes described in this Privacy Policy or as required by applicable law.
              </p>
            </section>

            {/* 8. Your Privacy Rights and Choices */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                8. Your Privacy Rights and Choices
              </h2>
              <p>You may contact Aarunya Villas to:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-white/80">
                <li>Request information about the personal data we maintain about you.</li>
                <li>Request correction or updating of inaccurate personal information.</li>
                <li>Request deletion of your personal information, subject to applicable legal requirements.</li>
                <li>Withdraw your consent to marketing or promotional communications.</li>
                <li>Raise questions or concerns regarding our privacy practices.</li>
              </ul>
              <p className="text-white/75 text-xs sm:text-sm">
                We will handle such requests in accordance with applicable law.
              </p>
            </section>

            {/* 9. Third-Party Websites */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                9. Third-Party Websites
              </h2>
              <p>
                Our website may contain links to external websites or third-party services.
              </p>
              <p>
                Aarunya Villas is not responsible for the privacy practices or content of external websites. We encourage visitors to review the privacy policies of third-party websites before sharing personal information.
              </p>
            </section>

            {/* 10. Changes to This Privacy Policy */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                10. Changes to This Privacy Policy
              </h2>
              <p>
                Aarunya Villas reserves the right to update this Privacy Policy to reflect changes in our business practices, website functionality, or applicable laws.
              </p>
              <p>
                Any revisions will be published on this page along with the updated effective date.
              </p>
            </section>

            {/* 11. Contact Us */}
            <section className="space-y-6 border-t border-white/15 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                11. Contact Us
              </h2>
              <p>
                If you have any questions regarding this Privacy Policy, the use of your personal information, or your communication preferences, please contact:
              </p>
              
              <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
                  Aarunya Villas
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-white/80">
                  <div>
                    <span className="block text-light-brown text-xs uppercase tracking-wider font-semibold mb-1">
                      Website
                    </span>
                    <a
                      href="https://www.aarunyavillas.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white underline transition-colors"
                    >
                      https://www.aarunyavillas.com/
                    </a>
                  </div>
                  <div>
                    <span className="block text-light-brown text-xs uppercase tracking-wider font-semibold mb-1">
                      Operating Legal Entity
                    </span>
                    <span className="text-white font-medium">Greenrich Group (Greenrich Highlands)</span>
                  </div>
                  <div>
                    <span className="block text-light-brown text-xs uppercase tracking-wider font-semibold mb-1">
                      Email
                    </span>
                    <a
                      href="mailto:info@aarunyavillas.com"
                      className="hover:text-white underline transition-colors"
                    >
                      info@aarunyavillas.com
                    </a>
                  </div>
                  <div>
                    <span className="block text-light-brown text-xs uppercase tracking-wider font-semibold mb-1">
                      Phone / Mobile
                    </span>
                    <a
                      href="tel:+919985899999"
                      className="hover:text-white underline transition-colors"
                    >
                      +91 99858 99999
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                    <span className="block text-white font-semibold text-sm mb-1">Corporate / Office Location</span>
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                      <strong>Greenrich Group</strong><br />
                      10th Floor, One Golden Mile,<br />
                      Golden Mile Rd, Kokapet, Hyderabad - 500075
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                    <span className="block text-white font-semibold text-sm mb-1">Site Office</span>
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                      <strong>Aarunya Villas</strong><br />
                      Greenrich Highlands, Thummaloor,<br />
                      Hyderabad, Telangana 501359 (Near ORR Exit-14)
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <LocationFooterSection />
    </div>
  );
};

export default PrivacyPolicyPage;
