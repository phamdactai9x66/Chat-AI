// Tham chiếu UI
const messagesEl = document.getElementById("messages");
const inputEl = document.getElementById("messageInput");
const formEl = document.getElementById("composer");
const paneEl = document.getElementById("messagePane");
const renderedIds = new Set();

// Tạo clientId cố định cho trình duyệt hiện tại
let CLIENT_ID = localStorage.getItem("clientId");
if (!CLIENT_ID) {
  CLIENT_ID = crypto.randomUUID();
  localStorage.setItem("clientId", CLIENT_ID);
}

function avatarUrl(seed) {
  return `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(
    seed,
  )}`;
}

// ĐOẠN CODE KHỞI TẠO FIREBASE
const firebaseConfig = window.FIREBASE_CONFIG;
let roomRef = null;
try {
  if (firebaseConfig) {
    firebase.initializeApp(firebaseConfig);
    const db = firebase.database();
    const ROOM_ID = "default";
    // 2:
    // roomRef = db.ref(`rooms/${ROOM_ID}/messages`);
  }
} catch (e) {
  console.error("Firebase init error", e);
}

// HIỂN THỊ TIN NHẮN
function renderMessage(msg) {
  const self = msg.clientId === CLIENT_ID;
  const li = document.createElement("li");
  li.className = `flex items-start gap-3 ${self ? "justify-end" : ""}`;

  const avatar = document.createElement("img");
  avatar.src = avatarUrl(msg.clientId || msg.name || "anonymous");
  avatar.alt = msg.name || "Khách";
  avatar.className = `size-9 shrink-0 rounded-full ring-2 ${
    self ? "ring-red-200" : "ring-red-100"
  } bg-white`;

  const bubble = document.createElement("div");
  bubble.className = `max-w-[75%] rounded-2xl px-3 py-2 text-sm leading-relaxed shadow ${
    self
      ? "bg-red-600 text-white rounded-br-sm"
      : "bg-white text-slate-800 rounded-bl-sm border border-red-200"
  }`;

  const name = document.createElement("div");
  name.textContent = msg.name || "Ai đó";
  name.className = `text-xs mb-1 ${self ? "text-red-200" : "text-red-600"}`;

  const text = document.createElement("div");
  text.textContent = msg.text;

  bubble.appendChild(name);
  bubble.appendChild(text);

  if (self) {
    li.appendChild(bubble);
    li.appendChild(avatar);
  } else {
    li.appendChild(avatar);
    li.appendChild(bubble);
  }

  messagesEl.appendChild(li);
  if (msg.id) renderedIds.add(msg.id);
}

// Lắng nghe tin nhắn mới từ Firebase (chỉ hiển thị tin nhắn không phải của mình)
if (roomRef) {
  roomRef.on("child_added", (snapshot) => {
    const msg = snapshot.val();
    if (!msg) return;
    if (msg.id && renderedIds.has(msg.id)) return;
    // 3:
    // renderMessage(msg);
    paneEl.scrollTop = paneEl.scrollHeight;
  });
}
// KHI BẤM NÚT GỬI/SUBMIT
formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  // 1:
  // const text = inputEl.value.trim(); // lấy dữ liệu từ ô input
  // if (!text) return;

  // 2:
  // Tạo đối tượng tin nhắn kèm thông tin nhận diện client
  // const msg = {
  //   id: crypto.randomUUID(),
  //   clientId: CLIENT_ID,
  //   name: "Anonymous",
  //   text,
  //   ts: Date.now(),
  // };

  // 3:
  // Hiển thị ngay tin nhắn của mình
  // renderMessage(msg);
  paneEl.scrollTop = paneEl.scrollHeight;

  // Gửi lên Firebase nếu đã cấu hình
  if (roomRef) {
    // 2:
    // roomRef.push(msg);
  } else {
    console.warn("Chưa cấu hình Firebase, tin nhắn chỉ hiển thị cục bộ.");
  }

  // 1:
  // Xoá dữ liệu trên ô input
  // inputEl.value = "";
});

// 1:
// inputEl.addEventListener("keydown", (e) => {
//   if (e.key === "Enter" && !e.shiftKey) {
//     e.preventDefault();
//     formEl.requestSubmit();
//   }
// });
