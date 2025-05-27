


// Intelligent React Components
;
const globals={"errorMessageElement":null};

export default function main(event, args) {
  const inputElement = event.currentTarget;
  let inputValue = inputElement.value;

  if (inputValue.length > 20) {
    if (!globals.errorMessageElement) {
      globals.errorMessageElement = document.createElement("div");
      globals.errorMessageElement.id = "input-error-message";
      globals.errorMessageElement.style.color = "red";
      inputElement.parentNode.appendChild(globals.errorMessageElement);
    }
    globals.errorMessageElement.textContent =
      "Input cannot exceed 20 characters.";
  } else {
    if (globals.errorMessageElement) {
      globals.errorMessageElement.textContent = "";
    }

    if (inputValue.length > 0) {
      inputValue = inputValue.charAt(0).toUpperCase() + inputValue.slice(1);
      inputElement.value = inputValue;
    }
  }
}





export const meta = {
  thoughts: "The event listener will listen for the input event, validate the length of the input text, show an error message if it exceeds 20 characters, and convert the first character to uppercase. I will use globals to persist the error message element and avoid creating duplicate elements.",
  expect: "The input element should have a parent node to append the error message to. The `args` object does not need any specific fields."
}
