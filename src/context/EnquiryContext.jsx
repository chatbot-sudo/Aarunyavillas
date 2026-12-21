import { createContext, useContext, useState, useCallback } from "react";

const EnquiryContext = createContext(null);

const VERIFIED_KEY = "phoneVerified";

const readVerified = () => {
  try {
    return localStorage.getItem(VERIFIED_KEY) === "true";
  } catch {
    return false;
  }
};

export const EnquiryProvider = ({ children }) => {
  const [isEnquireModalOpen, setIsEnquireModalOpen] = useState(false);
  // Shared across every lead form / gate so a submission anywhere unlocks everywhere.
  const [isVerified, setIsVerified] = useState(readVerified);

  const openEnquireModal = useCallback(() => {
    setIsEnquireModalOpen(true);
  }, []);

  const closeEnquireModal = useCallback(() => {
    setIsEnquireModalOpen(false);
  }, []);

  const markVerified = useCallback(() => {
    try {
      localStorage.setItem(VERIFIED_KEY, "true");
    } catch {
      // Storage unavailable (private mode etc.) — in-memory state still applies.
    }
    setIsVerified(true);
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        isEnquireModalOpen,
        openEnquireModal,
        closeEnquireModal,
        isVerified,
        markVerified,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return context;
};
