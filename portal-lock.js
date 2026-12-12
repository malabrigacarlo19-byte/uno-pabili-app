function openProtectedPortal(portalType) {
  const pins = {
    rider: "9876", // Palitan mo ng sarili mong Rider PIN
    admin: "9876"  // Palitan mo ng sarili mong Admin PIN
  };

  if (!Object.prototype.hasOwnProperty.call(pins, portalType)) {
    alert("Hindi kilalang portal.");
    return;
  }

  const enteredPin = prompt("Ilagay ang " + portalType.toUpperCase() + " PIN:");
  if (enteredPin === null) return;

  if (enteredPin.trim() === pins[portalType]) {
    if (portalType === "rider") {
      showRiderPortal();
    } else if (portalType === "admin") {
      showAdminPortal();
    }
  } else {
    alert("Maling PIN.");
  }
}

function showRiderPortal() {
  window.location.href = "./rider.html";
}

function showAdminPortal() {
  window.location.href = "./admin.html";
}