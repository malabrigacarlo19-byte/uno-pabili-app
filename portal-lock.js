function openProtectedPortal(portalType) {
  const pins = {
    rider: "1234", // Palitan mo ng sarili mong Rider PIN
    admin: "9876"  // Palitan mo ng sarili mong Admin PIN
  };

  const enteredPin = prompt("Ilagay ang " + portalType.toUpperCase() + " PIN:");
  if (enteredPin === null) return;

  if (enteredPin === pins[portalType]) {
    if (portalType === "rider") {
      // Ilagay dito ang code o function na nagbubukas ng Rider Portal
      showRiderPortal();
    } else if (portalType === "admin") {
      // Ilagay dito ang code o function na nagbubukas ng Admin Portal
      showAdminPortal();
    }
  } else {
    alert("Maling PIN.");
  }
}