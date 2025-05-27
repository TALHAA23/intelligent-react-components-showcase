
import "./css/form.css"
// Intelligent React Components
;
const globals={"isFormBuilt":false};
function createElement(tag, options) {
  const element = document.createElement(tag);

  if (options) {
    Object.entries(options).forEach(([key, value]) => {
      if (key === "className") {
        element.className = value || "~#$%&&";
      } else if (key === "onclick") {
        element.onclick = value;
      } else {
        element[key] = value || "~#$%&&";
      }
    });
  }
  return element;
}
function createFormField(id, labelText, type) {
  const fieldContainer = createElement("div", {
    className: "form-field",
  });

  const label = createElement("label", {
    htmlFor: id,
    textContent: labelText + ":",
    className: "form-label",
  });

  let input;
  if (type === "textarea") {
    input = createElement("textarea", {
      id: id,
      name: id,
      className: "form-input form-textarea",
    });
  } else {
    input = createElement("input", {
      type: type,
      id: id,
      name: id,
      className: "form-input",
    });
  }
  fieldContainer.appendChild(label);
  fieldContainer.appendChild(input);

  return fieldContainer;
}
function setStatus(message, type) {
  const statusDiv = document.getElementById("form-formStatus");
  statusDiv.textContent = message;
  statusDiv.className = `form-status form-status-${type}` || "~#$%&&";
}

export default function main(event, args) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const data = {};

  // Extract data without the filename prefix
  for (const [key, value] of formData.entries()) {
    const unprefixedKey = key.replace("form-", "");
    data[unprefixedKey] = value;
  }

  console.log("Form data:", data);
  setStatus("Form submitted successfully!", "success");
}

export function formBuilder(formElement, args) {
  if (globals.isFormBuilt) return;

  if (!(formElement instanceof HTMLFormElement)) {
    console.error("Invalid form element. Expected HTMLFormElement.");
    return;
  }

  formElement.className = "form";

  const title = createElement("h1", {
    textContent: "Contact Us",
    className: "form-title",
  });

  const statusContainer = createElement("div", {
    id: "form-formStatus",
    className: "form-status",
  });
  formElement.appendChild(title);
  formElement.appendChild(statusContainer);
  const nameField = createFormField("form-name", "Name", "text");
  const emailField = createFormField("form-email", "Email", "email");
  const messageField = createFormField(
    "form-message",
    "Type Your Message",
    "textarea",
  );

  formElement.appendChild(nameField);
  formElement.appendChild(emailField);
  formElement.appendChild(messageField);

  globals.isFormBuilt = true;
}



export const meta = {
  thoughts: "The prompt requests a simple contact form with name, email, and message fields. The `filename` is set to `form`, and the `listener` is `onSubmit`. I will prefix all class name with filename- to avoid collision. I must remeber to extract form values before inserting into the database.",
  expect: "Create an HTML element with a form class of 'form'. The generated JavaScript code is designed to be used with an existing form element and will not create a new form element itself. The form should be placed where you want the registration form to appear on your webpage."
}
