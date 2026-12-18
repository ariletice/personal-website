/* Arielle Stevenson — Transit Portfolio
   Scroll reveals, contact form. */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var revealTargets = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) {
      el.classList.add("visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Contact drafts are sent by the visitor in their own mail app.
  var form = document.getElementById("contact-form");
  if (form) {
    var nameInput = document.getElementById("contact-name");
    var emailInput = document.getElementById("contact-email");
    var messageInput = document.getElementById("contact-message");
    var statusEl = document.getElementById("contact-status");
    form.noValidate = true; form.hidden = false;

    function setFieldError(input, message) {
      var field = input.closest(".contact-field");
      var errorEl = field ? field.querySelector(".contact-field-error") : null;
      if (!field || !errorEl) return;
      if (message) {
        field.classList.add("is-invalid");
        errorEl.textContent = message;
        errorEl.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", errorEl.id);
      } else {
        field.classList.remove("is-invalid");
        errorEl.textContent = "";
        errorEl.hidden = true;
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
      }
    }

    function clearStatus() {
      statusEl.hidden = true;
      statusEl.classList.remove("is-success", "is-error");
      statusEl.innerHTML = "";
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function validate() {
      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var message = messageInput.value.trim();
      var ok = true;

      if (!name) {
        setFieldError(nameInput, "Please enter your name.");
        ok = false;
      } else {
        setFieldError(nameInput, "");
      }

      if (!email) {
        setFieldError(emailInput, "Please enter your email.");
        ok = false;
      } else if (!isValidEmail(email)) {
        setFieldError(emailInput, "Please enter a valid email address.");
        ok = false;
      } else {
        setFieldError(emailInput, "");
      }

      if (!message) {
        setFieldError(messageInput, "Please enter a message.");
        ok = false;
      } else {
        setFieldError(messageInput, "");
      }

      return ok
        ? { name: name, email: email, message: message }
        : null;
    }

    [nameInput, emailInput, messageInput].forEach(function (input) {
      input.addEventListener("input", function () {
        if (input.closest(".contact-field").classList.contains("is-invalid")) {
          setFieldError(input, "");
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();


      clearStatus();
      var data = validate();
      if (!data) {
        var firstInvalid = form.querySelector(".is-invalid input, .is-invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Sync trimmed values into the fields without clearing on failure.
      nameInput.value = data.name;
      emailInput.value = data.email;
      messageInput.value = data.message;

      var destination = document.querySelector(".direct-email").href;
      var subject = encodeURIComponent("Portfolio inquiry from " + data.name);
      var body = encodeURIComponent(data.message + "\n\n" + data.name + "\n" + data.email);
      statusEl.textContent = "Send the draft in your email app. If it didn’t open, copy your note and use the address above.";
      statusEl.hidden = false;
      window.location.href = destination + "?subject=" + subject + "&body=" + body;
    });
  }
})();
