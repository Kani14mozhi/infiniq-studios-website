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

    if (!section) return;

    var viewport = section.querySelector(".container48");
    var track = section.querySelector(".container49");
    var previousButton = section.querySelector(".button-previous");
    var nextButton = section.querySelector(".button-next");

    if (!viewport || !track || !previousButton || !nextButton) {
      return;
    }

    if (track.dataset.carouselReady === "true") {
      return;
    }

    track.dataset.carouselReady = "true";


    /* -----------------------------------------
       ORIGINAL CARDS
    ----------------------------------------- */

    var originalCards =
      Array.prototype.slice.call(track.children);

    if (!originalCards.length) {
      return;
    }


    /* -----------------------------------------
       CLONE FIRST CARD
       Last → cloned first
    ----------------------------------------- */

    var firstClone =
      originalCards[0].cloneNode(true);

    firstClone.classList.add("carousel-clone");

    track.appendChild(firstClone);


    var cards =
      Array.prototype.slice.call(track.children);

    var currentIndex = 0;

    var originalCount =
      originalCards.length;


    /* -----------------------------------------
       CARD + GAP DISTANCE
    ----------------------------------------- */

    function getStep() {

      var card = cards[0];

      if (!card) {
        return 392;
      }

      var cardWidth =
        card.getBoundingClientRect().width;

      var styles =
        window.getComputedStyle(track);

      var gap =
        parseFloat(styles.columnGap) ||
        parseFloat(styles.gap) ||
        24;

      return cardWidth + gap;
    }


    /* -----------------------------------------
       MOVE CAROUSEL
    ----------------------------------------- */

    function updateCarousel(animate) {

      var step = getStep();

      if (animate) {

        track.style.transition =
          "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)";

      } else {

        track.style.transition = "none";

      }

      track.style.transform =
        "translate3d(" +
        (-currentIndex * step) +
        "px, 0, 0)";


      /*
       * Previous disabled only at first card
       */

      if (currentIndex === 0) {

        previousButton.classList.add(
          "carousel-disabled"
        );

      } else {

        previousButton.classList.remove(
          "carousel-disabled"
        );

      }


      /*
       * NEXT is never disabled
       */

      nextButton.classList.remove(
        "carousel-disabled"
      );
    }


    /* -----------------------------------------
       NEXT
    ----------------------------------------- */

    function nextSlide() {

      currentIndex++;

      updateCarousel(true);


      /*
       * We are now showing the CLONED first card.
       *
       * Example:
       *
       * 1 → 2 → 3 → 4 → 1(clone)
       *
       * After the animation finishes,
       * silently jump to real first card.
       */

      if (currentIndex === originalCount) {

        setTimeout(function () {

          currentIndex = 0;

          updateCarousel(false);

        }, 650);
      }
    }


    /* -----------------------------------------
       PREVIOUS
    ----------------------------------------- */

    function previousSlide() {

      if (currentIndex <= 0) {
        return;
      }

      currentIndex--;

      updateCarousel(true);
    }


    /* -----------------------------------------
       NEXT BUTTON
    ----------------------------------------- */

    nextButton.addEventListener(
      "click",
      function (event) {

        event.preventDefault();

        nextSlide();

      }
    );


    /* -----------------------------------------
       PREVIOUS BUTTON
    ----------------------------------------- */

    previousButton.addEventListener(
      "click",
      function (event) {

        event.preventDefault();

        previousSlide();

      }
    );


    /* -----------------------------------------
       KEYBOARD
    ----------------------------------------- */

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


    /* -----------------------------------------
       RESIZE
    ----------------------------------------- */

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


    /* -----------------------------------------
       INITIAL POSITION
    ----------------------------------------- */

    updateCarousel(false);

  }


  /* -----------------------------------------
     INITIALIZE
  ----------------------------------------- */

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
   FV FORMS
   Home + Services + Contact
   Validation only on Send Message.
   ========================================================= */
(function () {
  "use strict";

  var SERVICE_DATA = {
    Development: [
      "Website Development",
      "E-commerce Development",
      "Web Application Development",
      "Mobile App Development",
      "Maintenance & Support"
    ],
    Marketing: [
      "Digital Marketing",
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Performance Marketing",
      "Analytics & Reporting",
      "Email Marketing",
      "WhatsApp Marketing",
      "Digital Growth Strategy",
      "Local Business Marketing"
    ],
    Other: [
      "Graphic Design",
      "Video & Motion Design",
      "Branding"
    ]
  };

  function textValue(el) {
    if (!el) return "";
    return typeof el.value === "string" ? el.value.trim() : "";
  }

  function emailOK(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function phoneOK(value) {
    return /^\d{10}$/.test(value.replace(/\D/g, ""));
  }

  function errorBox(group, message) {
    if (!group) return null;
    var el = group.querySelector(".fv-form-error");
    if (!el) {
      el = document.createElement("div");
      el.className = "fv-form-error";
      group.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    group.classList.add("fv-invalid");
    return el;
  }

  function clearError(group) {
    if (!group) return;
    var el = group.querySelector(".fv-form-error");
    if (el) el.classList.remove("show");
    group.classList.remove("fv-invalid");
  }

  function addLiveClear(field, group) {
    if (!field) return;
    field.addEventListener("input", function () {
      if (textValue(field) !== "") clearError(group);
    });
    field.addEventListener("change", function () {
      if (textValue(field) !== "") clearError(group);
    });
  }

  function makeInput(parent, type, id, placeholder) {
    var input = document.createElement("input");
    input.type = type;
    input.id = id;
    input.placeholder = placeholder;
    input.autocomplete = type === "email" ? "email" :
      type === "tel" ? "tel" : "name";
    input.className = "fv-generated-input";
    parent.innerHTML = "";
    parent.appendChild(input);
    return input;
  }

  function makeTextarea(parent, id, placeholder) {
    var area = document.createElement("textarea");
    area.id = id;
    area.placeholder = placeholder;
    area.className = "fv-generated-textarea";
    area.rows = 4;
    parent.innerHTML = "";
    parent.appendChild(area);
    return area;
  }

  /* ---------------------------------------------------------
     HOME FORM
     --------------------------------------------------------- */
  function setupHome() {
    var section = document.querySelector(".section6");
    if (!section) return;

    var form = section.querySelector(".form");
    var groups = section.querySelectorAll(".container75");
    if (!form || groups.length < 6) return;

    var nameGroup = groups[0];
    var emailGroup = groups[1];
    var phoneGroup = groups[2];
    var categoryGroup = groups[3];
    var serviceGroup = groups[4];
    var messageGroup = groups[5];

    var nameParent = nameGroup.querySelector(".text-input");
    var emailParent = emailGroup.querySelector(".email-input");
    var phoneParent = phoneGroup.querySelector(".phone-input");
    var messageParent = messageGroup.querySelector(".text-area");

    var name = nameParent.querySelector("input") ||
      makeInput(nameParent, "text", "homeName", "Your full name");
    var email = emailParent.querySelector("input") ||
      makeInput(emailParent, "email", "homeEmail", "your@email.com");
    var phone = phoneParent.querySelector("input") ||
      makeInput(phoneParent, "tel", "homePhone", "98765 43210");
    phone.maxLength = 10;
    phone.inputMode = "numeric";

    var message = messageParent.querySelector("textarea") ||
      makeTextarea(messageParent, "homeMessage",
        "Tell us about your exams, timelines, or questions");

    var categoryBox = categoryGroup.querySelector(".text-input");
    var serviceBox = serviceGroup.querySelector(".text-input");
    if (!categoryBox || !serviceBox) return;

    var categoryValue = categoryBox.querySelector(".university-school-organisation");
    var serviceValue = serviceBox.querySelector(".university-school-organisation");
    var categoryTrigger = categoryBox.querySelector(".frame-1597880591");
    var serviceTrigger = serviceBox.querySelector(".frame-1597880591");

    if (!categoryValue || !serviceValue || !categoryTrigger || !serviceTrigger) return;

    categoryBox.classList.add("fv-custom-dropdown");
    serviceBox.classList.add("fv-custom-dropdown");

    var categoryMenu = document.createElement("div");
    categoryMenu.className = "fv-dropdown-menu";
    var serviceMenu = document.createElement("div");
    serviceMenu.className = "fv-dropdown-menu";
    categoryBox.appendChild(categoryMenu);
    serviceBox.appendChild(serviceMenu);

    var selectedCategory = "";
    var selectedService = "";

    function renderMenu(menu, items, onSelect) {
      menu.innerHTML = "";
      items.forEach(function (item) {
        var option = document.createElement("div");
        option.className = "fv-dropdown-option";
        option.textContent = item;
        option.addEventListener("click", function (e) {
          e.stopPropagation();
          onSelect(item);
          menu.parentElement.classList.remove("fv-dropdown-open");
        });
        menu.appendChild(option);
      });
    }

    renderMenu(categoryMenu, ["Development", "Marketing", "Other"], function (item) {
      selectedCategory = item;
      selectedService = "";
      categoryValue.textContent = item;
      categoryValue.classList.add("fv-selected");
      serviceValue.textContent = "Select a Specific Service";
      serviceValue.classList.remove("fv-selected");
      renderMenu(serviceMenu, SERVICE_DATA[item] || [], function (service) {
        selectedService = service;
        serviceValue.textContent = service;
        serviceValue.classList.add("fv-selected");
        clearError(serviceGroup);
      });
      clearError(categoryGroup);
      clearError(serviceGroup);
    });

    categoryTrigger.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      categoryBox.classList.toggle("fv-dropdown-open");
      serviceBox.classList.remove("fv-dropdown-open");
    });

    serviceTrigger.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (!selectedCategory) {
        errorBox(categoryGroup, "Please select a service category.");
        return;
      }
      serviceBox.classList.toggle("fv-dropdown-open");
      categoryBox.classList.remove("fv-dropdown-open");
    });

    [name, email, phone, message].forEach(function (field) {
      addLiveClear(field, field === name ? nameGroup :
        field === email ? emailGroup :
        field === phone ? phoneGroup : messageGroup);
    });

    var send = section.querySelector(".container78 .button2");
    if (!send) return;

    send.addEventListener("click", function (e) {
      e.preventDefault();
      var valid = true;
      var first = null;

      function check(condition, group, msg) {
        if (!condition) {
          errorBox(group, msg);
          valid = false;
          if (!first) first = group;
        } else clearError(group);
      }

      check(textValue(name) !== "", nameGroup, "Name is required.");
      check(emailOK(textValue(email)), emailGroup, "Please enter a valid email address.");
      check(phoneOK(textValue(phone)), phoneGroup, "Phone number is required.");
      check(selectedCategory !== "", categoryGroup, "Please select a service category.");
      check(selectedService !== "", serviceGroup, "Please select a specific service.");
      check(textValue(message) !== "", messageGroup, "Message is required.");

      if (!valid && first) {
        first.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  /* ---------------------------------------------------------
     SERVICES FORM
     --------------------------------------------------------- */
  function setupServices() {
    var name = document.getElementById("serviceName");
    var email = document.getElementById("serviceEmail");
    var phone = document.getElementById("servicePhone");
    var category = document.getElementById("serviceCategory");
    var service = document.getElementById("specificService");
    var message = document.getElementById("serviceMessage");

    if (!name || !email || !phone || !category || !service) return;

    var formArea = name.closest(".form");
    var send = formArea ? formArea.querySelector(".container106 .button2") : null;
    if (!send) send = document.querySelector(".container106 .button2");

    /* Keep only Development, Marketing and Other. */
    category.innerHTML =
      '<option value="" selected disabled>Select a Service Category</option>' +
      '<option value="development">Development</option>' +
      '<option value="marketing">Marketing</option>' +
      '<option value="other">Other</option>';

    function loadServices() {
      var key = category.value === "development" ? "Development" :
        category.value === "marketing" ? "Marketing" :
        category.value === "other" ? "Other" : "";

      service.innerHTML =
        '<option value="" selected disabled>Select a Specific Service</option>';

      (SERVICE_DATA[key] || []).forEach(function (item) {
        var option = document.createElement("option");
        option.value = item;
        option.textContent = item;
        service.appendChild(option);
      });

      service.disabled = !key;
    }

    category.addEventListener("change", function () {
      loadServices();
      clearError(category.closest(".container103"));
      clearError(service.closest(".container103"));
    });

    [name, email, phone, service, message].forEach(function (field) {
      if (!field) return;
      var group = field.closest(".container103");
      addLiveClear(field, group);
    });

    if (send) {
      send.addEventListener("click", function (e) {
        e.preventDefault();

        var valid = true;
        var first = null;

        function check(field, condition, msg) {
          var group = field && field.closest(".container103");
          if (!condition) {
            errorBox(group, msg);
            valid = false;
            if (!first) first = group;
          } else clearError(group);
        }

        check(name, textValue(name) !== "", "Name is required.");
        check(email, emailOK(textValue(email)), "Please enter a valid email address.");
        check(phone, phoneOK(textValue(phone)), "Phone number is required.");
        check(category, textValue(category) !== "", "Please select a service category.");
        check(service, textValue(service) !== "", "Please select a specific service.");
        if (message) check(message, textValue(message) !== "", "Message is required.");

        if (!valid && first) {
          first.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }

    loadServices();
  }

  /* ---------------------------------------------------------
     CONTACT FORM
     Same behavior as Home + Services.
     --------------------------------------------------------- */
  function setupContact() {
    var form = document.getElementById("contactForm");
    if (!form) return;

    var name = document.getElementById("nameInput");
    var email = document.getElementById("emailInput");
    var phone = document.getElementById("phoneInput");
    var message = document.getElementById("messageInput");

    /*
     * Validation errors must belong to the OUTER form group,
     * not the phone input row itself. The phone row is a flex
     * container, so putting the error inside it makes the text
     * squeeze vertically beside the input.
     */
    var nameGroup = name.closest(".form-group") || document.getElementById("nameField");
    var emailGroup = email.closest(".form-group") || document.getElementById("emailField");
    var phoneGroup = phone.closest(".form-group") || document.getElementById("phoneField");
    var categoryBox = document.getElementById("categoryDropdown");
    var serviceBox = document.getElementById("serviceDropdown");
    var categoryTrigger = document.getElementById("categoryTrigger");
    var serviceTrigger = document.getElementById("serviceTrigger");
    var categoryValue = document.getElementById("categoryValue");
    var serviceValue = document.getElementById("serviceValue");
    var send = document.getElementById("submitContactForm");

    if (!name || !email || !phone || !message ||
        !nameGroup || !emailGroup || !phoneGroup ||
        !categoryBox || !serviceBox || !categoryTrigger ||
        !serviceTrigger || !categoryValue || !serviceValue || !send) return;

    var categoryGroup = categoryBox.closest(".form-group") || categoryBox;
    var serviceGroup = serviceBox.closest(".form-group") || serviceBox;
    var messageGroup = message.closest(".form-group") || message;

    var categoryMenu = categoryBox.querySelector(".dropdown-options");
    var serviceMenu = serviceBox.querySelector(".dropdown-options");

    if (!categoryMenu || !serviceMenu) return;

    var selectedCategory = "";
    var selectedService = "";

    function renderServices(category) {
      serviceMenu.innerHTML = "";

      (SERVICE_DATA[category] || []).forEach(function (item) {
        var option = document.createElement("div");
        option.className = "dropdown-option";
        option.setAttribute("data-value", item);
        option.textContent = item;

        option.addEventListener("click", function (e) {
          e.stopPropagation();
          selectedService = item;
          serviceValue.textContent = item;
          serviceValue.classList.add("dropdown-value-selected");
          serviceBox.classList.remove("open");
          clearError(serviceGroup);
        });

        serviceMenu.appendChild(option);
      });
    }

    categoryMenu.innerHTML = "";
    ["Development", "Marketing", "Other"].forEach(function (item) {
      var option = document.createElement("div");
      option.className = "dropdown-option";
      option.setAttribute("data-value", item);
      option.textContent = item;

      option.addEventListener("click", function (e) {
        e.stopPropagation();
        selectedCategory = item;
        selectedService = "";

        categoryValue.textContent = item;
        categoryValue.classList.add("dropdown-value-selected");

        serviceValue.textContent = "Select a Specific Service";
        serviceValue.classList.remove("dropdown-value-selected");

        renderServices(item);

        categoryBox.classList.remove("open");
        clearError(categoryGroup);
        clearError(serviceGroup);
      });

      categoryMenu.appendChild(option);
    });

    categoryTrigger.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      categoryBox.classList.toggle("open");
      serviceBox.classList.remove("open");
    });

    serviceTrigger.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();

      if (!selectedCategory) {
        errorBox(categoryGroup, "Please select a service category.");
        return;
      }

      serviceBox.classList.toggle("open");
      categoryBox.classList.remove("open");
    });

    document.addEventListener("click", function () {
      categoryBox.classList.remove("open");
      serviceBox.classList.remove("open");
    });

    addLiveClear(name, nameGroup);
    addLiveClear(email, emailGroup);
    addLiveClear(phone, phoneGroup);
    addLiveClear(message, messageGroup);

    send.addEventListener("click", function (e) {
      e.preventDefault();

      var valid = true;
      var first = null;

      function check(condition, group, msg) {
        if (!condition) {
          errorBox(group, msg);
          valid = false;
          if (!first) first = group;
        } else clearError(group);
      }

      check(textValue(name) !== "", nameGroup, "Name is required.");
      check(emailOK(textValue(email)), emailGroup, "Please enter a valid email address.");
      check(phoneOK(textValue(phone)), phoneGroup, "Phone number is required.");
      check(selectedCategory !== "", categoryGroup, "Please select a service category.");
      check(selectedService !== "", serviceGroup, "Please select a specific service.");
      check(textValue(message) !== "", messageGroup, "Message is required.");

      if (!valid && first) {
        first.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  function initForms() {
    setupHome();
    setupServices();
    setupContact();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initForms);
  } else {
    initForms();
  }
})();
/* =========================================================
   WHY CHOOSE — CONVERT EXISTING CARDS TO HOVER CARDS
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  const section = document.querySelector(".section4 .container24");

  if (!section) return;

  /*
   * Your exported HTML has the cards deeply nested.
   * The second card set is the one using:
   * briefcase / stars / chip / chart / chat / support icons.
   */

  const allCards = section.querySelectorAll(".article3");

  if (allCards.length < 2) return;

  const source = allCards[1];

  const cards = [
    source,
    source.querySelector(".article4"),
    source.querySelector(".article5"),
    source.querySelector(".article6"),
    source.querySelector(".article7"),
    source.querySelector(".article8")
  ].filter(Boolean);

  if (cards.length !== 6) return;


  /* Create clean wrapper */

  const wrapper = document.createElement("div");

  wrapper.className = "why-choose-hover-wrapper";


  /* Move cards into wrapper */

  cards.forEach(function (card, index) {

    card.classList.add("why-choose-hover-card");

    /* Remove old absolute positioning */

    card.style.left = "0";
    card.style.top = "0";

    /* Find description */

    const description =
      card.querySelector(
        ":scope > .leading-the-revolution-towards-a-global-digital-fi2, " +
        ":scope > .leading-the-revolution-towards-a-global-digital-fi3"
      );

    if (description) {
      description.classList.add("why-choose-hover-description");

      /* Move description directly inside card */

      wrapper.appendChild(card);
    }

  });


  /* Put wrapper inside section */

  section.appendChild(wrapper);


  /* -------------------------------------------------------
     Clean the cards after moving them
     ------------------------------------------------------- */

  wrapper.querySelectorAll(".why-choose-hover-card").forEach(function (card) {

    const header = card.querySelector(":scope > .container25");

    const description =
      card.querySelector(
        ":scope > .leading-the-revolution-towards-a-global-digital-fi2, " +
        ":scope > .leading-the-revolution-towards-a-global-digital-fi3"
      );

    if (header) {
      header.style.display = "flex";
    }

    if (description) {
      description.classList.add("why-choose-hover-description");
    }

  });

});