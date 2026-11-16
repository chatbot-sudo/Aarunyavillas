import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useEnquiry } from "../context/EnquiryContext";
import ProjectAccessModal from "./ProjectAccessModal";
import { isLeadCaptured, onLeadCaptured } from "../utils/leadCapture";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});
  const [isPhoneVerified, setIsPhoneVerified] = useState(isLeadCaptured());
  const [showPhonePopup, setShowPhonePopup] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { openEnquireModal } = useEnquiry();

  // Stay in sync with lead capture done in any other component/tab.
  useEffect(() => {
    const sync = () => setIsPhoneVerified(isLeadCaptured());
    sync();
    return onLeadCaptured(sync);
  }, []);

  const menuItems = [
    { label: "Home", id: "hero", path: "/" },
    { label: "Club Aarunya", id: "clubhouse", path: "/clubhouse" },
    { label: "Central Park", id: "central-park", path: "/central-park" },
    {
      label: "Plans",
      id: "plans",
      hasSubmenu: true,
      submenu: [
        {
          label: "Aira",
          id: "the-aira",
          path: "/villa/the-aira",
        },
        {
          label: "Arna",
          id: "the-arna",
          path: "/villa/the-arna",
        },
        {
          label: "Aura",
          id: "the-aura",
          path: "/villa/the-aura",
        },
      ],
    },
    { label: "Specifications", id: "specifications", path: "/specifications" },
    { label: "Blog", id: "blog", path: "/blog" },
  ];

  const toggleSubmenu = (id) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleMenuClick = (item) => {
    // isPhoneVerified is kept in sync via the lead-captured broadcast, so a
    // visitor who just submitted a form elsewhere is never re-prompted.
    if (item.id === "plans" && !isPhoneVerified) {
      setShowPhonePopup(true);
      return;
    }

    if (item.hasSubmenu) {
      toggleSubmenu(item.id);
    } else {
      handleNavigation(item);
    }
  };

  const handleNavigation = (item) => {
    if (item.path === "/") {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          window.scrollTo(0, 0);
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (item.path) {
      const path =
        item.floorIndex !== undefined
          ? `${item.path}?floorIndex=${item.floorIndex}`
          : item.path;
      navigate(path);
    }
    if (!item.hasSubmenu) {
      setIsMenuOpen(false);
      setExpandedMenus({});
    }
  };

  return (
    <>
      {/* Logo Container */}
      <div className="fixed top-4 sm:top-6 left-4 sm:left-6 z-50 bg-milk/80 backdrop-blur-md shadow-sm rounded-md p-2 sm:p-2.5 transition-transform hover:scale-105">
        <img
          src="/aarunya.svg"
          alt="AarunyaVillas – 5BHK Triplex Premium Villas In Tukkuguda"
          className="w-16 sm:w-18 md:w-20 lg:w-24 h-auto cursor-pointer"
          onClick={() => handleNavigation({ path: "/" })}
        />
      </div>

      {/* Header Actions: Enquire Now Button + Hamburger Menu Button */}
      <div className="fixed top-4 sm:top-6 right-4 sm:right-6 z-50 flex items-center gap-2 sm:gap-3">
        {/* Enquire Now Button (Top Navigation) */}
        <button
          onClick={openEnquireModal}
          className="bg-gradient-to-r from-[#8fbc5f] to-[#5a8f3a] hover:from-[#9dcc6d] hover:to-[#68a044] text-[#1b2e1b] font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-md sm:rounded-lg shadow-md hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 uppercase tracking-wider flex items-center gap-1.5 cursor-pointer border border-[#e8f5e8]/40"
          aria-label="Enquire Now"
        >
          <span>Enquire Now</span>
          <span className="hidden sm:inline font-bold">→</span>
        </button>

        {/* Hamburger Menu Button */}
        <button
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
            if (isMenuOpen) setExpandedMenus({});
          }}
          className="bg-milk/80 backdrop-blur-md shadow-sm rounded-md p-2 sm:p-2.5 w-10 h-10 sm:w-12 sm:h-12 flex flex-col gap-1.5 justify-center items-center cursor-pointer group"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-5 sm:w-6 bg-gray-800 transition-all duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 w-5 sm:w-6 bg-gray-800 transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 w-5 sm:w-6 bg-gray-800 transition-all duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Side Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 sm:w-96 bg-gradient-to-b from-teal-800 to-teal-950 shadow-2xl z-[60] transition-transform duration-500 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            setIsMenuOpen(false);
            setExpandedMenus({});
          }}
          className="absolute top-6 right-6 text-white text-3xl hover:rotate-90 transition-transform duration-300"
          aria-label="Close menu"
        >
          ×
        </button>

        {/* Menu Items */}
        <nav className="flex flex-col pt-24 px-8 pb-8 overflow-y-auto max-h-[calc(100vh-140px)]">
          {menuItems.map((item, index) => (
            <div key={item.id}>
              <button
                onClick={() => handleMenuClick(item)}
                className="w-full text-left text-white text-lg font-light py-4 border-b border-teal-600/20 hover:bg-teal-600/20 hover:pl-4 transition-all duration-300 tracking-wide flex items-center justify-between"
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: isMenuOpen
                    ? "slideIn 0.4s ease-out forwards"
                    : "none",
                  opacity: isMenuOpen ? 1 : 0,
                }}
              >
                <span>{item.label}</span>
                {item.hasSubmenu && (
                  <span className="text-xl font-light">
                    {expandedMenus[item.id] ? "−" : "+"}
                  </span>
                )}
              </button>

              {/* Level 1 Submenu */}
              {item.hasSubmenu && expandedMenus[item.id] && (
                <div className="pl-4 border-l-2 border-teal-400/30 ml-2">
                  {item.submenu.map((subItem) => (
                    <div key={subItem.id}>
                      <button
                        onClick={() =>
                          subItem.hasSubmenu
                            ? toggleSubmenu(subItem.id)
                            : handleNavigation(subItem)
                        }
                        className="w-full text-left text-white/90 text-lg font-light py-3 border-b border-teal-600/10 hover:bg-teal-600/10 hover:pl-2 transition-all duration-300 flex items-center justify-between"
                      >
                        <span>{subItem.label}</span>
                        {subItem.hasSubmenu && (
                          <span className="text-lg font-light">
                            {expandedMenus[subItem.id] ? "−" : "+"}
                          </span>
                        )}
                      </button>

                      {/* Level 2 Submenu */}
                      {subItem.hasSubmenu && expandedMenus[subItem.id] && (
                        <div className="pl-4 border-l-2 border-teal-400/30 ml-2">
                          {subItem.submenu.map((subSubItem) => (
                            <div key={subSubItem.id}>
                              <button
                                onClick={() =>
                                  subSubItem.hasSubmenu
                                    ? toggleSubmenu(subSubItem.id)
                                    : handleNavigation(subSubItem)
                                }
                                className="w-full text-left text-white/85 text-base font-light py-3 border-b border-teal-600/10 hover:bg-teal-600/10 hover:pl-2 transition-all duration-300 flex items-center justify-between"
                              >
                                <span>{subSubItem.label}</span>
                                {subSubItem.hasSubmenu && (
                                  <span className="text-base font-light">
                                    {expandedMenus[subSubItem.id] ? "−" : "+"}
                                  </span>
                                )}
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Enquire Now CTA Inside Menu */}
          <div className="mt-8 pt-4">
            <button
              onClick={() => {
                setIsMenuOpen(false);
                setExpandedMenus({});
                openEnquireModal();
              }}
              className="w-full text-center py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#8fbc5f] to-[#5a8f3a] hover:from-[#9dcc6d] hover:to-[#68a044] text-[#1b2e1b] font-bold text-base uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Enquire Now</span>
              <span className="text-lg">→</span>
            </button>
          </div>
        </nav>

        {/* Bottom Info */}
        <div className="absolute bottom-6 left-8 right-8 text-white/70 text-sm space-y-1">
          <p className="font-light">© 2025 Aarunya Villas</p>
          <p className="text-xs">Greenrich Highlands, Tukkuguda</p>
        </div>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[55] transition-opacity duration-500"
          onClick={() => {
            setIsMenuOpen(false);
            setExpandedMenus({});
          }}
        />
      )}

      {/* Project Access Modal (Updated to Name, Phone, and Email fields) */}
      <ProjectAccessModal
        isOpen={showPhonePopup}
        onClose={() => setShowPhonePopup(false)}
        onSuccess={() => {
          setIsPhoneVerified(true);
          toggleSubmenu("plans");
        }}
        title="Exclusive Access"
        subtitle="Please enter your name, phone number, and email to view our premium floor plans."
      />

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default NavBar;
