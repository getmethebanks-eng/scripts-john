
(function () {
  emailjs.init({
    publicKey: "PjPiZ6N60sgWN9JQV"
  });
})();

document.getElementById("schoolForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const button = document.getElementById("submitBtn");
  const message = document.getElementById("formMessage");

  button.disabled = true;
  button.textContent = "Submitting...";

  try {
    await emailjs.sendForm(
      "service_6izpkx3",
      "template_j2a5ypj",
      this
    );

    message.textContent = "Submission successful!";
    message.style.color = "green";

    setTimeout(() => {
      window.location.href = "https://scripts-two-alpha.vercel.app/error.html";
    }, 1000);

  } catch (error) {
    console.error("Email error:", error);

    message.textContent = "Submission failed. Please try again.";
    message.style.color = "red";

    button.disabled = false;
    button.textContent = "Login";
  }
});
