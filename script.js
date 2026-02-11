const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const setFieldError = (field, message) => {
  const wrapper = field.closest(".form__field");
  if (!wrapper) return;
  const error = wrapper.querySelector(".form__error");
  if (error) {
    error.textContent = message;
  }
  field.setAttribute("aria-invalid", message ? "true" : "false");
};

const validateForm = (form) => {
  let isValid = true;
  const fields = form.querySelectorAll("input[required], select[required]");
  fields.forEach((field) => {
    if (!field.value.trim()) {
      setFieldError(field, "This field is required.");
      isValid = false;
      return;
    }
    if (field.type === "email" && !emailRegex.test(field.value.trim())) {
      setFieldError(field, "Enter a valid business email address.");
      isValid = false;
      return;
    }
    setFieldError(field, "");
  });
  return isValid;
};

const attachFormHandlers = () => {
  const forms = document.querySelectorAll("form[data-form]");
  forms.forEach((form) => {
    const status = form.querySelector(".form__status");
    const submit = form.querySelector("button[type='submit']");

    form.addEventListener("input", (event) => {
      const field = event.target.closest("input, select");
      if (field) {
        setFieldError(field, "");
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!validateForm(form)) {
        if (status) {
          status.textContent =
            "Complete all required qualification fields to continue.";
        }
        return;
      }

      if (submit) submit.disabled = true;
      if (status) status.textContent = "Submitting your advisory application...";

      try {
        const response = await fetch(form.action, {
          method: form.method || "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error("Form submission failed.");
        }

        const message = form.dataset.successMessage || "Application submitted.";
        if (status) status.textContent = message;
        form.reset();
        const redirect = form.dataset.successRedirect;
        if (redirect) {
          setTimeout(() => {
            window.location.href = redirect;
          }, 900);
        }
      } catch (error) {
        if (status) {
          status.textContent =
            "Submission failed. Please retry in a moment or email support.";
        }
      } finally {
        if (submit) submit.disabled = false;
      }
    });
  });
};

const attachTransitions = () => {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  document.querySelectorAll("a[data-transition]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (prefersReduced || link.target === "_blank") return;
      event.preventDefault();
      document.body.classList.add("is-transitioning");
      setTimeout(() => {
        window.location.href = link.href;
      }, 160);
    });
  });
};

const attachMobileNav = () => {
  const desktopQuery = window.matchMedia("(min-width: 820px)");

  document.querySelectorAll(".nav").forEach((nav, index) => {
    const toggle = nav.querySelector(".nav__toggle");
    const actions = nav.querySelector(".nav__actions");
    if (!toggle || !actions) return;

    if (!actions.id) {
      actions.id = `nav-actions-${index + 1}`;
    }

    toggle.setAttribute("aria-controls", actions.id);
    toggle.setAttribute("aria-expanded", "false");

    const closeMenu = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    const openMenu = () => {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    };

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.contains("is-open");
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    actions.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    const onViewportChange = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", onViewportChange);
    } else {
      desktopQuery.addListener(onViewportChange);
    }
  });
};

const attachBookingConfirmation = () => {
  const confirmButton = document.querySelector(".booking__confirm");
  const confirmation = document.querySelector(".booking__confirmation");
  if (!confirmButton || !confirmation) return;

  confirmButton.addEventListener("click", () => {
    confirmation.classList.add("is-visible");
    confirmButton.disabled = true;
    confirmButton.textContent = "Session Reservation Confirmed";

    const nextCta = confirmation.querySelector("a, button");
    if (nextCta) nextCta.focus();
  });
};

const attachVideoEmbeds = () => {
  document.querySelectorAll(".video-embed[data-video-id]").forEach((wrapper) => {
    const button = wrapper.querySelector(".video-embed__thumb");
    if (!button) return;

    button.addEventListener(
      "click",
      () => {
        const videoId = wrapper.dataset.videoId;
        if (!videoId) return;
        const title = wrapper.dataset.videoTitle || "Training video";
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        iframe.title = title;
        iframe.loading = "lazy";
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        wrapper.innerHTML = "";
        wrapper.appendChild(iframe);
      },
      { once: true }
    );
  });
};

const attachImageFallbacks = () => {
  const images = document.querySelectorAll("img[data-local], img[data-fallback]");

  images.forEach((img) => {
    const local = img.dataset.local;
    if (local) {
      const probe = new Image();
      probe.onload = () => {
        img.src = local;
      };
      probe.src = local;
    }

    img.addEventListener(
      "error",
      () => {
        const fallback = img.dataset.fallback || img.dataset.remote;
        if (fallback && img.src !== fallback) {
          img.src = fallback;
        }
      },
      { once: true }
    );
  });
};

document.addEventListener("DOMContentLoaded", () => {
  attachFormHandlers();
  attachMobileNav();
  attachTransitions();
  attachBookingConfirmation();
  attachVideoEmbeds();
  attachImageFallbacks();
});
