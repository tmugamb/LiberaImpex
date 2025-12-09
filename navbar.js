document.addEventListener("DOMContentLoaded", function() {
  // Profile dropdown
  const profileMenu = document.querySelector(".profile-menu");
  const profileIcon = document.querySelector(".profile-icon");

  profileIcon.addEventListener("click", () => {
    profileMenu.classList.toggle("active");
  });

  // Services dropdown
  const servicesMenu = document.querySelector(".services-menu");
  const servicesLink = servicesMenu.querySelector("a");
  const servicesDropdownLinks = servicesMenu.querySelectorAll(".dropdown a");

  // Toggle dropdown on "Services" link click
  servicesLink.addEventListener("click", function(e) {
    e.preventDefault();
    servicesMenu.classList.toggle("active");
  });

  // Hide dropdown when any dropdown link is clicked
  servicesDropdownLinks.forEach(link => {
    link.addEventListener("click", function() {
      servicesMenu.classList.remove("active");
      // Navigation will happen automatically
    });
  });

  // Close dropdowns if clicked outside
  document.addEventListener("click", (e) => {
    if (!profileMenu.contains(e.target)) {
      profileMenu.classList.remove("active");
    }
    if (!servicesMenu.contains(e.target)) {
      servicesMenu.classList.remove("active");
    }
  });
});
// Select all dropdown menus
const bookingMenu = document.querySelector(".booking-menu");
const careersMenu = document.querySelector(".careers-menu");

// Toggle dropdown visibility on click
[bookingMenu, careersMenu].forEach(menu => {
  if (menu) {
    menu.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent click from bubbling up
      menu.classList.toggle("active");

      // Close other dropdowns when one is opened
      [bookingMenu, careersMenu].forEach(other => {
        if (other !== menu) other.classList.remove("active");
      });
    });
  }
});

// Close dropdowns when clicking outside
document.addEventListener("click", () => {
  [bookingMenu, careersMenu].forEach(menu => {
    menu.classList.remove("active");
  });
});
