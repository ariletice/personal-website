/* Arielle Stevenson — Transit Portfolio
   Scroll reveals, experience accordion, contact form. */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mobileQuery = window.matchMedia("(max-width: 768px)");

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

  /* ---------- Experience accordion ---------- */
  var nodes = Array.prototype.slice.call(document.querySelectorAll(".exp-node"));

  function setNodeOpen(node, open) {
    var toggle = node.querySelector(".exp-toggle");
    var details = node.querySelector(".exp-details");
    if (!toggle || !details) return;

    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      details.removeAttribute("hidden");
      node.classList.add("is-open");
    } else {
      details.setAttribute("hidden", "");
      node.classList.remove("is-open");
    }
  }

  function closeOtherNodes(except) {
    nodes.forEach(function (node) {
      if (node !== except) setNodeOpen(node, false);
    });
  }

  nodes.forEach(function (node) {
    var toggle = node.querySelector(".exp-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", function () {
      var willOpen = toggle.getAttribute("aria-expanded") !== "true";
      if (willOpen && mobileQuery.matches) {
        closeOtherNodes(node);
      }
      setNodeOpen(node, willOpen);
    });
  });

  /* ---------- Contact form ----------
     Integration point: set CONTACT_FORM_ENDPOINT to a Formspree, Getform,
     Web3Forms, or similar form endpoint URL when ready.
     Leave empty until a real endpoint is configured — the UI will validate
     and show the error fallback with a direct email link.
     Example: "https://formspree.io/f/xxxxxxxx"
  */
  var CONTACT_FORM_ENDPOINT = "";
  var CONTACT_FALLBACK_EMAIL = "hello@ariellestevenson.com";

  var form = document.getElementById("contact-form");
  if (form) {
    var nameInput = document.getElementById("contact-name");
    var emailInput = document.getElementById("contact-email");
    var messageInput = document.getElementById("contact-message");
    var submitBtn = document.getElementById("contact-submit");
    var statusEl = document.getElementById("contact-status");
    var sending = false;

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

    function showSuccess() {
      statusEl.classList.remove("is-error");
      statusEl.classList.add("is-success");
      statusEl.textContent = "Message sent. I’ll be in touch soon.";
      statusEl.hidden = false;
    }

    function showError() {
      statusEl.classList.remove("is-success");
      statusEl.classList.add("is-error");
      statusEl.innerHTML =
        "Something went wrong. Please try again or " +
        '<a href="mailto:' +
        CONTACT_FALLBACK_EMAIL +
        '">email me directly</a>.';
      statusEl.hidden = false;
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

    function setSending(isSending) {
      sending = isSending;
      submitBtn.disabled = isSending;
      submitBtn.textContent = isSending ? "Sending…" : "Send Message";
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
      if (sending) return;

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

      if (!CONTACT_FORM_ENDPOINT) {
        showError();
        return;
      }

      setSending(true);

      var body = new FormData();
      body.append("name", data.name);
      body.append("email", data.email);
      body.append("message", data.message);

      fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        body: body,
        headers: { Accept: "application/json" },
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed");
          form.reset();
          showSuccess();
        })
        .catch(function () {
          showError();
        })
        .then(function () {
          setSending(false);
        });
    });
  }
})();
