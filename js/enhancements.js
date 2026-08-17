(function () {
  "use strict";

  /* Scroll reveal: IntersectionObserver keeps animation lightweight. */
  var revealSelectors = [
    ".section > *", ".section2 > *", ".section3 > *", ".section4 > *",
    ".section5 > *", ".section6 > *", ".section-solutions-ai-exam-platform-for-every-organization-greatify > *",
    ".footer > *", ".article", ".article2", ".article3", ".article4",
    ".article5", ".article6", ".article7", ".article8", ".container2"
  ];

  var revealItems = [];
  revealSelectors.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      if (!el.hasAttribute("data-reveal") && !revealItems.includes(el)) {
        el.setAttribute("data-reveal", "");
        revealItems.push(el);
      }
    });
  });

  /* Avoid animating huge nested groups twice. */
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealItems.forEach(function (el, index) {
      if (index % 4 === 1) el.setAttribute("data-delay", "1");
      if (index % 4 === 2) el.setAttribute("data-delay", "2");
      if (index % 4 === 3) el.setAttribute("data-delay", "3");
      observer.observe(el);
    });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Add a subtle scroll state to the navigation. */
  var navs = document.querySelectorAll(".navigation, .gs-nav");
  function updateNav() {
    var scrolled = window.scrollY > 12;
    navs.forEach(function (nav) { nav.classList.toggle("gs-scrolled", scrolled); });
  }
  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });
})();
/* =========================================================
   FEATURED SERVICES CAROUSEL
   Paste this at the VERY BOTTOM of enhancements.js
   ========================================================= */

(function () {

  "use strict";

  function initFeaturedServicesCarousel() {

    var section = document.querySelector(".section4");

    if (!section) {
      return;
    }

    var viewport = section.querySelector(".container48");
    var track = section.querySelector(".container49");

    var previousButton = section.querySelector(".button-previous");
    var nextButton = section.querySelector(".button-next");

    if (!viewport || !track || !previousButton || !nextButton) {
      return;
    }


    /* Prevent duplicate initialization */
    if (track.dataset.carouselReady === "true") {
      return;
    }

    track.dataset.carouselReady = "true";


    /* Get the 4 service cards */
    var cards = Array.prototype.slice.call(track.children);

    if (cards.length === 0) {
      return;
    }


    var currentIndex = 0;

    var maxIndex = cards.length - 1;


    /* =====================================================
       Get exact card movement distance
       ===================================================== */

    function getStep() {

      var firstCard = cards[0];

      if (!firstCard) {
        return 392;
      }

      var cardWidth =
        firstCard.getBoundingClientRect().width;

      var styles =
        window.getComputedStyle(track);

      var gap =
        parseFloat(styles.columnGap) ||
        parseFloat(styles.gap) ||
        24;

      return cardWidth + gap;
    }


    /* =====================================================
       Move cards
       ===================================================== */

    function updateCarousel(animate) {

      var step = getStep();

      var translateX =
        -(currentIndex * step);


      if (animate) {

        track.style.transition =
          "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)";

      } else {

        track.style.transition = "none";

      }


      track.style.transform =
        "translate3d(" +
        translateX +
        "px, 0, 0)";


      /* Previous button */

      if (currentIndex <= 0) {

        previousButton.classList.add(
          "carousel-disabled"
        );

      } else {

        previousButton.classList.remove(
          "carousel-disabled"
        );

      }


      /* Next button */

      if (currentIndex >= maxIndex) {

        nextButton.classList.add(
          "carousel-disabled"
        );

      } else {

        nextButton.classList.remove(
          "carousel-disabled"
        );

      }

    }


    /* =====================================================
       NEXT
       ===================================================== */

    

      function nextSlide() {

  /* Last card → first card */
  if (currentIndex >= maxIndex) {

    currentIndex = 0;

    updateCarousel(false);

    return;
  }

  currentIndex++;

  updateCarousel(true);
}


    /* =====================================================
       PREVIOUS
       ===================================================== */

    function previousSlide() {

      if (currentIndex <= 0) {
        return;
      }

      currentIndex--;

      updateCarousel(true);
    }


    /* =====================================================
       CLICK EVENTS
       ===================================================== */

    nextButton.addEventListener(
      "click",
      function (event) {

        event.preventDefault();

        nextSlide();

      }
    );


    previousButton.addEventListener(
      "click",
      function (event) {

        event.preventDefault();

        previousSlide();

      }
    );


    /* =====================================================
       KEYBOARD
       ===================================================== */

    nextButton.setAttribute(
      "tabindex",
      "0"
    );

    previousButton.setAttribute(
      "tabindex",
      "0"
    );


    nextButton.addEventListener(
      "keydown",
      function (event) {

        if (
          event.key === "Enter" ||
          event.key === " "
        ) {

          event.preventDefault();

          nextSlide();

        }

      }
    );


    previousButton.addEventListener(
      "keydown",
      function (event) {

        if (
          event.key === "Enter" ||
          event.key === " "
        ) {

          event.preventDefault();

          previousSlide();

        }

      }
    );


    /* =====================================================
       WINDOW RESIZE
       ===================================================== */

    var resizeTimer;

    window.addEventListener(
      "resize",
      function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(
          function () {

            updateCarousel(false);

          },
          100
        );

      }
    );


    /* =====================================================
       INITIAL STATE
       Website Development = MAIN CARD
       ===================================================== */

    updateCarousel(false);

  }


  /* Wait until everything is loaded */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initFeaturedServicesCarousel
    );

  } else {

    initFeaturedServicesCarousel();

  }

})();
/* =========================================================
   CONTACT FORM VALIDATION + DROPDOWNS
========================================================= */

(function () {
  "use strict";

  var form = document.getElementById("contactForm");

  if (!form) return;


  /* =====================================================
     ELEMENTS
  ===================================================== */

  var nameInput =
    document.getElementById("nameInput");

  var emailInput =
    document.getElementById("emailInput");

  var phoneInput =
    document.getElementById("phoneInput");

  var messageInput =
    document.getElementById("messageInput");


  var nameField =
    document.getElementById("nameField");

  var emailField =
    document.getElementById("emailField");

  var phoneField =
    document.getElementById("phoneField");


  var nameError =
    document.getElementById("nameError");

  var emailError =
    document.getElementById("emailError");

  var phoneError =
    document.getElementById("phoneError");

  var categoryError =
    document.getElementById("categoryError");

  var serviceError =
    document.getElementById("serviceError");

  var otherServiceError =
    document.getElementById("otherServiceError");


  /* =====================================================
     DROPDOWNS
  ===================================================== */

  var categoryDropdown =
    document.getElementById("categoryDropdown");

  var categoryTrigger =
    document.getElementById("categoryTrigger");

  var categoryValue =
    document.getElementById("categoryValue");


  var serviceDropdown =
    document.getElementById("serviceDropdown");

  var serviceTrigger =
    document.getElementById("serviceTrigger");

  var serviceValue =
    document.getElementById("serviceValue");


  var otherServiceGroup =
    document.getElementById("otherServiceGroup");

  var otherServiceDropdown =
    document.getElementById("otherServiceDropdown");

  var otherServiceTrigger =
    document.getElementById("otherServiceTrigger");

  var otherServiceValue =
    document.getElementById("otherServiceValue");


  var submitButton =
    document.getElementById("submitContactForm");


  var selectedCategory = "";
  var selectedService = "";
  var selectedOtherService = "";


  /* =====================================================
     ERROR FUNCTIONS
  ===================================================== */

  function showError(field, errorElement, message) {

    if (field) {
      field.classList.add("invalid");
    }

    if (errorElement) {
      errorElement.textContent = message;
      errorElement.classList.add("show");
    }

  }


  function clearError(field, errorElement) {

    if (field) {
      field.classList.remove("invalid");
    }

    if (errorElement) {
      errorElement.classList.remove("show");
    }

  }


  /* =====================================================
     CATEGORY DROPDOWN
  ===================================================== */

  categoryTrigger.addEventListener(
    "click",
    function (event) {

      event.stopPropagation();

      categoryDropdown.classList.toggle("open");

      serviceDropdown.classList.remove("open");

      if (otherServiceDropdown) {
        otherServiceDropdown.classList.remove("open");
      }

    }
  );


  categoryDropdown
    .querySelectorAll(".dropdown-option")
    .forEach(function (option) {

      option.addEventListener(
        "click",
        function (event) {

          event.stopPropagation();

          selectedCategory =
            option.getAttribute("data-value");

          categoryValue.textContent =
            selectedCategory;

          categoryValue.classList.add(
            "dropdown-value-selected"
          );

          categoryDropdown.classList.remove("open");

          clearError(
            categoryDropdown,
            categoryError
          );

        }
      );

    });


  /* =====================================================
     SPECIFIC SERVICE DROPDOWN
  ===================================================== */

  serviceTrigger.addEventListener(
    "click",
    function (event) {

      event.stopPropagation();

      serviceDropdown.classList.toggle("open");

      categoryDropdown.classList.remove("open");

      if (otherServiceDropdown) {
        otherServiceDropdown.classList.remove("open");
      }

    }
  );


  serviceDropdown
    .querySelectorAll(".dropdown-option")
    .forEach(function (option) {

      option.addEventListener(
        "click",
        function (event) {

          event.stopPropagation();

          selectedService =
            option.getAttribute("data-value");

          serviceValue.textContent =
            selectedService;

          serviceValue.classList.add(
            "dropdown-value-selected"
          );

          serviceDropdown.classList.remove("open");

          clearError(
            serviceDropdown,
            serviceError
          );


          /* =========================================
             OTHER
          ========================================= */

          if (selectedService === "Other") {

            otherServiceGroup.classList.add("show");

          } else {

            otherServiceGroup.classList.remove("show");

            selectedOtherService = "";

            otherServiceValue.textContent =
              "Select an Other Service";

            otherServiceValue.classList.remove(
              "dropdown-value-selected"
            );

            clearError(
              otherServiceDropdown,
              otherServiceError
            );

          }

        }
      );

    });


  /* =====================================================
     OTHER SERVICE DROPDOWN
  ===================================================== */

  otherServiceTrigger.addEventListener(
    "click",
    function (event) {

      event.stopPropagation();

      otherServiceDropdown.classList.toggle("open");

      serviceDropdown.classList.remove("open");

    }
  );


  otherServiceDropdown
    .querySelectorAll(".dropdown-option")
    .forEach(function (option) {

      option.addEventListener(
        "click",
        function (event) {

          event.stopPropagation();

          selectedOtherService =
            option.getAttribute("data-value");

          otherServiceValue.textContent =
            selectedOtherService;

          otherServiceValue.classList.add(
            "dropdown-value-selected"
          );

          otherServiceDropdown.classList.remove(
            "open"
          );

          clearError(
            otherServiceDropdown,
            otherServiceError
          );

        }
      );

    });


  /* =====================================================
     CLOSE DROPDOWNS OUTSIDE
  ===================================================== */

  document.addEventListener(
    "click",
    function () {

      categoryDropdown.classList.remove("open");

      serviceDropdown.classList.remove("open");

      if (otherServiceDropdown) {
        otherServiceDropdown.classList.remove(
          "open"
        );
      }

    }
  );


  /* =====================================================
     LIVE NAME VALIDATION
  ===================================================== */

  nameInput.addEventListener(
    "input",
    function () {

      if (nameInput.value.trim() !== "") {

        clearError(
          nameField,
          nameError
        );

      }

    }
  );


  /* =====================================================
     LIVE EMAIL VALIDATION
  ===================================================== */

  emailInput.addEventListener(
    "input",
    function () {

      var emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (
        emailPattern.test(
          emailInput.value.trim()
        )
      ) {

        clearError(
          emailField,
          emailError
        );

      }

    }
  );


  /* =====================================================
     PHONE
  ===================================================== */

  phoneInput.addEventListener(
    "input",
    function () {

      phoneInput.value =
        phoneInput.value.replace(/\D/g, "");

      if (
        phoneInput.value.length === 10
      ) {

        clearError(
          phoneField,
          phoneError
        );

      }

    }
  );


  /* =====================================================
     SUBMIT / VALIDATE
  ===================================================== */

  submitButton.addEventListener(
    "click",
    function (event) {

      event.preventDefault();


      var valid = true;


      /* NAME */

      if (
        nameInput.value.trim() === ""
      ) {

        showError(
          nameField,
          nameError,
          "Please enter your name"
        );

        valid = false;

      } else {

        clearError(
          nameField,
          nameError
        );

      }


      /* EMAIL */

      var emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (
        emailInput.value.trim() === "" ||
        !emailPattern.test(
          emailInput.value.trim()
        )
      ) {

        showError(
          emailField,
          emailError,
          "Please enter a valid email address"
        );

        valid = false;

      } else {

        clearError(
          emailField,
          emailError
        );

      }


      /* PHONE */

      var phone =
        phoneInput.value.replace(
          /\D/g,
          ""
        );

      if (phone.length !== 10) {

        showError(
          phoneField,
          phoneError,
          "Please enter your phone number"
        );

        valid = false;

      } else {

        clearError(
          phoneField,
          phoneError
        );

      }


      /* CATEGORY */

      if (selectedCategory === "") {

        showError(
          categoryDropdown,
          categoryError,
          "Please select a service category"
        );

        valid = false;

      } else {

        clearError(
          categoryDropdown,
          categoryError
        );

      }


      /* SPECIFIC SERVICE */

      if (selectedService === "") {

        showError(
          serviceDropdown,
          serviceError,
          "Please select a specific service"
        );

        valid = false;

      } else {

        clearError(
          serviceDropdown,
          serviceError
        );

      }


      /* OTHER SERVICE */

      if (
        selectedService === "Other" &&
        selectedOtherService === ""
      ) {

        showError(
          otherServiceDropdown,
          otherServiceError,
          "Please select an other service"
        );

        valid = false;

      }


      /* =================================================
         SUCCESS
      ================================================= */

      if (valid) {

        console.log(
          "Form is valid and ready to submit",
          {
            name:
              nameInput.value.trim(),

            email:
              emailInput.value.trim(),

            phone:
              phoneInput.value.trim(),

            category:
              selectedCategory,

            service:
              selectedService,

            otherService:
              selectedOtherService,

            message:
              messageInput.value.trim()
          }
        );

      }

    }
  );

})();
document.addEventListener("DOMContentLoaded", function () {

  const section = document.querySelector(".section4 .container24");

  if (!section) return;

  const cardSets = section.querySelectorAll(":scope > .article3");

  if (cardSets.length < 2) return;

  /* 
     First article3 = old/duplicate cards
     Second article3 = correct cards with the icons
  */
  const oldSet = cardSets[0];
  const correctSet = cardSets[1];


  /* Remove ONLY the old duplicate set */
  oldSet.remove();


  /* Create right-side wrapper */
  const wrapper = document.createElement("div");
  wrapper.className = "infiniq-cards-wrapper";


  /*
     Get the six cards BEFORE moving anything.
     Because the HTML is nested, we have to collect them
     from inside the second article3.
  */
  const cards = [
    correctSet,
    correctSet.querySelector(":scope > .article4"),
    correctSet.querySelector(":scope > .article4 > .article5"),
    correctSet.querySelector(":scope > .article4 > .article5 > .article6"),
    correctSet.querySelector(":scope > .article4 > .article5 > .article6 > .article7"),
    correctSet.querySelector(":scope > .article4 > .article5 > .article6 > .article7 > .article8")
  ];


  /* Move all six cards into the wrapper */
  cards.forEach(function (card, index) {

    if (!card) return;

    card.classList.add("infiniq-hover-card");

    /* Give each card its own position */
    card.style.position = "absolute";
    card.style.left = "0";
    card.style.top = (index * 145) + "px";

    /* Reset Figma transforms/reveal effects */
    card.style.transform = "none";
    card.style.opacity = "1";

    /* Find description */
    const description = card.querySelector(
      ":scope > .leading-the-revolution-towards-a-global-digital-fi2, " +
      ":scope > .leading-the-revolution-towards-a-global-digital-fi3"
    );

    if (description) {
      description.classList.add("infiniq-description");
    }

    wrapper.appendChild(card);
  });


  /* Add wrapper to the section */
  section.appendChild(wrapper);

});