import { useNavigate } from "react-router-dom";
import LeadModal from "./LeadModal";

/**
 * Project Access Modal
 * Gate in front of villa details / floor plans. Captures a lead, then lets the
 * visitor through to the villa page (no Thank You redirect for project leads).
 */
const ProjectAccessModal = ({
  isOpen,
  onClose,
  onSuccess,
  pendingVillaId = null,
  villaName = "",
  title = "Exclusive Project Access",
  subtitle = "Please enter your details to view floor plans and villa architecture.",
}) => {
  const navigate = useNavigate();

  const handleSubmitted = () => {
    onClose?.();
    onSuccess?.();
    if (pendingVillaId) {
      navigate(`/villa/${pendingVillaId}`);
      setTimeout(() => window.scrollTo(0, 0), 100);
    }
  };

  return (
    <LeadModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmitted={handleSubmitted}
      note={`Project Access Lead - ${villaName || pendingVillaId || "Floor Plans"}`}
      theme="light"
      badge="Aarunya Villas"
      title={title}
      subtitle={subtitle}
      phoneLabel="Phone Number"
      submitLabel="Proceed to Project Details"
      submittingLabel="Verifying..."
    />
  );
};

export default ProjectAccessModal;
