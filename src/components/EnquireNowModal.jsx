import { useNavigate } from "react-router-dom";
import { useEnquiry } from "../context/EnquiryContext";
import LeadModal from "./LeadModal";

/**
 * Enquire Now Modal
 * Opened from the "Enquire Now" buttons. Redirects to /thank-you on success.
 */
const EnquireNowModal = () => {
  const navigate = useNavigate();
  const { isEnquireModalOpen, closeEnquireModal } = useEnquiry();

  return (
    <LeadModal
      isOpen={isEnquireModalOpen}
      onClose={closeEnquireModal}
      onSubmitted={() => {
        closeEnquireModal();
        navigate("/thank-you");
      }}
      note="Enquire Now Menu Form Lead"
      badge="Direct Developer Enquiry"
      title="Enquire Now"
      subtitle="Schedule a private site tour or speak directly with our luxury villa concierge."
      nameLabel="Your Name"
      submitLabel="Submit Enquiry"
      submittingLabel="Submitting Enquiry..."
    />
  );
};

export default EnquireNowModal;
