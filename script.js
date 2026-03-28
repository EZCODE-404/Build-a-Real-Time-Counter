const textInput = document.getElementById("text-input");
const charCount = document.getElementById("char-count");

textInput.addEventListener("input", function () {
  let text = textInput.value;

  // Trim if more than 50 characters
  if (text.length > 50) {
    text = text.slice(0, 50);
    textInput.value = text; // update textarea so it never exceeds 50
  };

  // Update counter text
  charCount.textContent = "Character Count: " + text.length + "/50";

  // Change color when max reached
  if (text.length === 50) {
    charCount.style.color = "red";
  } else {
    charCount.style.color = "black";
  }
});















