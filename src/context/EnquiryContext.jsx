import { createContext, useContext, useState, useCallback } from "react";

const EnquiryContext = createContext(null);

export const EnquiryProvider = ({ children }) => {
  const [isEnquireModalOpen, setIsEnquireModalOpen] = useState(false);
  const [projectAccessState, setProjectAccessState] = useState({
    isOpen: false,
    villaId: null,
    villaName: "",
    onSuccess: null,
  });

  const openEnquireModal = useCallback(() => {
    setIsEnquireModalOpen(true);
  }, []);

  const closeEnquireModal = useCallback(() => {
    setIsEnquireModalOpen(false);
  }, []);

  const openProjectAccessModal = useCallback(({ villaId = null, villaName = "", onSuccess = null } = {}) => {
    setProjectAccessState({
      isOpen: true,
      villaId,
      villaName,
      onSuccess,
    });
  }, []);

  const closeProjectAccessModal = useCallback(() => {
    setProjectAccessState((prev) => ({
      ...prev,
      isOpen: false,
    }));
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        isEnquireModalOpen,
        openEnquireModal,
        closeEnquireModal,
        projectAccessState,
        openProjectAccessModal,
        closeProjectAccessModal,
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

