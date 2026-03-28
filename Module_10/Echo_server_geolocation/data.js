const ws = new WebSocket("wss://ws.ifelse.io");

const messages = document.getElementById("messages");
const input = document.getElementById("input");
const sendBtn = document.getElementById("send");
const geoBtn = document.getElementById("geo");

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
  if (event.data.startsWith("GEO:")) return;

  addMessage(event.data, "server");
});

geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    addMessage("Геолокация не поддерживается вашим браузером", "server");
    return;
  }

  navigator.geolocation.getCurrentPosition((pos) => {
    const { latitude, longitude } = pos.coords;

    const link = `https://www.openstreetmap.org/#map=18/${latitude}/${longitude}`;

    addMessage(`Моя гео-локация: ${link}`, "me");

    ws.send(`GEO:${latitude},${longitude}`);
  });
});
