const ws = new WebSocket("wss://ws.ifelse.io");

const messages = document.getElementById("messages");
const input = document.getElementById("input");
const sendBtn = document.getElementById("send");

function addMessage(text, className) {
  const div = document.createElement("div");
  div.className = "message " + className;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

sendBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text || ws.readyState !== WebSocket.OPEN) return;

  sendBtn.classList.add("sending");
  setTimeout(() => sendBtn.classList.remove("sending"), 300);

  addMessage(text, "me");
  ws.send(text);
  input.value = "";
});
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendBtn.click();
  }
});

ws.addEventListener("message", (event) => {
  addMessage(event.data, "server");
});
