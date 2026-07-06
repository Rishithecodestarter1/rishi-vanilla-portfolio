const FORMSPREE_ENDPOINT = "";

function getContactFormValues(form) {
  return {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    subject: form.subject.value.trim(),
    message: form.message.value.trim(),
  };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setFieldError(fieldName, message) {
  const error = document.querySelector(`[data-error-for="${fieldName}"]`);

  if (error) {
    error.textContent = message;
  }
}

function clearFieldErrors() {
  document.querySelectorAll("[data-error-for]").forEach((error) => {
    error.textContent = "";
  });
}

function validateContactForm(values) {
  const errors = {};

  if (values.name.length < 2) {
    errors.name = "Please enter your name with at least 2 characters.";
  }

  if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.subject.length < 3) {
    errors.subject = "Please enter a subject with at least 3 characters.";
  }

  if (values.message.length < 10) {
    errors.message = "Please enter a message with at least 10 characters.";
  }

  return errors;
}

function showFormMessage(message, isError = false) {
  const formMessage = document.querySelector("[data-form-message]");

  if (!formMessage) {
    return;
  }

  formMessage.textContent = message;
  formMessage.classList.toggle("is-error", isError);
}

function buildMailtoUrl(values) {
  const { profile } = window.PortfolioData;
  const body = [
    `Hi Rishi,`,
    "",
    values.message,
    "",
    `From: ${values.name}`,
    `Email: ${values.email}`,
  ].join("\n");

  return `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
}

async function submitToFormspree(values) {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    throw new Error("Form service did not accept the message.");
  }
}

function renderContactDetails() {
  const { profile } = window.PortfolioData;
  const container = document.querySelector("[data-contact-details]");

  if (!container) {
    return;
  }

  container.innerHTML = `
    <article class="contact-item">
      <span class="contact-icon" aria-hidden="true">@</span>
      <div class="contact-item-body">
        <h3>Email</h3>
        <p><a class="contact-link" href="mailto:${profile.email}">${profile.email}</a></p>
        <button class="copy-button" type="button" data-copy-email>Copy Email</button>
      </div>
    </article>
    <article class="contact-item">
      <span class="contact-icon" aria-hidden="true">Ph</span>
      <div class="contact-item-body">
        <h3>Phone</h3>
        <p><a class="contact-link" href="${profile.phoneHref}">${profile.phone}</a></p>
      </div>
    </article>
    <article class="contact-item">
      <span class="contact-icon" aria-hidden="true">Loc</span>
      <div class="contact-item-body">
        <h3>Location</h3>
        <p>${profile.location}</p>
      </div>
    </article>
  `;
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  const submitButton = document.querySelector("[data-submit-button]");

  if (!form) {
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFieldErrors();
    showFormMessage("");

    const values = getContactFormValues(form);
    const errors = validateContactForm(values);
    const hasErrors = Object.keys(errors).length > 0;

    Object.entries(errors).forEach(([fieldName, message]) => {
      setFieldError(fieldName, message);
    });

    if (hasErrors) {
      showFormMessage("Please fix the highlighted fields before sending.", true);
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
    }

    try {
      if (FORMSPREE_ENDPOINT) {
        await submitToFormspree(values);
        showFormMessage("Message sent through the connected form service.");
        form.reset();
      } else {
        window.location.href = buildMailtoUrl(values);
        showFormMessage("Opening your email app with the message ready to send.");
      }
    } catch (error) {
      showFormMessage("Something went wrong. Please email me directly.", true);
    }

    if (submitButton) {
      submitButton.disabled = false;
    }
  });
}

window.renderContactDetails = renderContactDetails;
window.initContactForm = initContactForm;
