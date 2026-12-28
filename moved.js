// Lets people delete what the old page kept on this phone.
const PREFIX = "scramble-checklist.";
const old = () => Object.keys(localStorage).filter((key) => key.startsWith(PREFIX));
const box = document.getElementById("old");

box.hidden = !old().length;
document.getElementById("delete").addEventListener("click", () => {
  if (!confirm("Delete the old passcodes and schedule from this phone? This cannot be undone.")) return;
  for (const key of old()) localStorage.removeItem(key);
  box.hidden = true;
  document.getElementById("status").textContent = "The old data is deleted.";
});
