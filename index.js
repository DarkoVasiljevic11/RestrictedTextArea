const textarea = document.getElementById("message");
const charCount = document.getElementById("charCount");
const maxChars = 250;

textarea.addEventListener("input", () => {
  const currentLength = textarea.value.length;
  charCount.textContent = currentLength;

  if (currentLength >= maxChars) {
    textarea.classList.add("limit-reached");
    charCount.parentElement.classList.add("limit-reached");
  } else {
    textarea.classList.remove("limit-reached");
    charCount.parentElement.classList.remove("limit-reached");
  }
});