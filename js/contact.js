// Contact page: links, form checks and sending.
const links = profileLinks();
$("#contact-links").innerHTML = links.length ? `<ul>${links.map((l) => `<li>${l}</li>`).join("")}</ul>` : "";
const copy = Object.assign(document.createElement("button"), { type: "button", className: "copy-email", textContent: "Copy email address" });
copy.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(P.email); copy.textContent = "Copied"; setTimeout(() => { copy.textContent = "Copy email address"; }, 2500); }
  catch { copy.textContent = P.email; }
});
$("#contact-links").append(copy);

const form = $("#contact-form"), feedback = $("#form-feedback");
const rules = {
  name: (v) => v ? "" : "Enter your name.",
  email: (v) => !v ? "Enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email address like name@example.com.",
  subject: (v) => v ? "" : "Enter a subject.",
  message: (v) => !v ? "Write your message." : v.length < 10 ? "Write at least 10 characters." : ""
};
function check(field) {
  const problem = rules[field.name](field.value.trim());
  $(`#${field.id}-error`).textContent = problem;
  field.setAttribute("aria-invalid", Boolean(problem));
  return !problem;
}
const fields = Object.keys(rules).map((n) => form.elements[n]);
fields.forEach((f) => f.addEventListener("input", () => { feedback.innerHTML = ""; if (f.getAttribute("aria-invalid") === "true") check(f); }));

// With an access key the form sends through Web3Forms. Without one it only prepares the message.
const formKey = (P.formKey || "").trim(), send = $("#send");
send.textContent = formKey ? "Send message" : "Prepare message";
$("#form-note").textContent = formKey
  ? "Your message goes to my inbox through Web3Forms, an email service. I use your details only to reply."
  : "This form prepares your message for Gmail or your own email app. It does not send or store anything.";

// Offers other ways to send the same text, after a failed send or when there is no access key.
function offerOtherWays(intro, subject, text) {
  feedback.innerHTML = `<div class="ready"><p>${intro}</p>
    <p class="actions"><a class="button" href="${esc(gmailUrl(P.email, subject, text))}" target="_blank" rel="noopener noreferrer">Open in Gmail<span class="sr-only"> (opens in a new tab)</span></a> <a class="button quiet" href="mailto:${esc(P.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}">Open in email app</a>
    <button type="button" class="button quiet" id="copy">Copy message</button></p></div>`;
  $("#copy").addEventListener("click", async (ev) => {
    try { await navigator.clipboard.writeText(`${subject}\n\n${text}`); ev.target.textContent = "Copied"; }
    catch { ev.target.textContent = "Copy failed. Select the text above."; }
  });
}

let sending = false;
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (sending) return;
  const bad = fields.filter((f) => !check(f));
  if (bad.length) {
    feedback.innerHTML = `<p class="bad">Fix ${bad.length === 1 ? "1 field" : bad.length + " fields"} above. Everything you typed is still there.</p>`;
    bad[0].focus();
    return;
  }
  const [name, email, subject, message] = fields.map((f) => f.value.trim());
  const text = `${message}\n\n${name}\n${email}`;
  if (!formKey) {
    offerOtherWays("<strong>Your message is ready, but it has not been sent.</strong> Send it from Gmail or your email app, or copy the text.", subject, text);
    return;
  }
  sending = true;
  send.setAttribute("aria-disabled", "true");
  send.textContent = "Sending…";
  feedback.innerHTML = "";
  try {
    const reply = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: formKey, from_name: "Portfolio contact form", name, email, subject, message })
    });
    const result = await reply.json();
    if (!reply.ok || !result.success) throw new Error(result.message || `Status ${reply.status}`);
    form.reset();
    feedback.innerHTML = `<div class="ready"><p><strong>Message sent.</strong> Thank you, ${esc(name)}. I will reply to ${esc(email)}.</p></div>`;
  } catch (problem) {
    console.warn("Contact form:", problem.message);
    offerOtherWays("<strong>Your message was not confirmed as sent.</strong> Check your internet connection and try again, or send it another way.", subject, text);
  } finally {
    sending = false;
    send.removeAttribute("aria-disabled");
    send.textContent = "Send message";
  }
});
