import ProjectAccessModal from "./ProjectAccessModal";

/**
 * PhoneVerificationPopup Component
 * Updated to include Name, Phone Number, and Email fields as requested,
 * while maintaining backward compatibility for all existing imports.
 */
const PhoneVerificationPopup = ({
  isOpen,
  onClose,
  onSuccess,
  pendingVillaId = null,
  villaName = "",
}) => {
  return (
    <ProjectAccessModal
      isOpen={isOpen}
      onClose={onClose}
      onSuccess={onSuccess}
      pendingVillaId={pendingVillaId}
      villaName={villaName}
      title="Exclusive Access"
      subtitle="Please enter your name, phone number, and email to view villa details."
    />
  );
};

export default PhoneVerificationPopup;
