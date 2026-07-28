const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#main-nav");
menuButton?.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

const roomContent = {
  nest: {
    label: "THE NEST",
    title: "Soft beginnings and familiar faces.",
    description: "A calm, cosy room with sensory play, floor-level discovery and plenty of one-to-one care.",
    items: ["Dedicated sleep space", "Flexible home routines", "1:3 adult-to-child ratio"]
  },
  meadow: {
    label: "THE MEADOW",
    title: "Movement, language and growing independence.",
    description: "A busy, welcoming room for climbing, pretending, making choices and finding the words to share them.",
    items: ["Free-flow garden access", "Small-group mealtimes", "1:5 adult-to-child ratio"]
  },
  studio: {
    label: "THE STUDIO",
    title: "Big ideas before big school.",
    description: "Projects, storytelling, making and outdoor challenge—with school readiness built naturally into the day.",
    items: ["Dedicated project space", "Local woodland visits", "1:8 adult-to-child ratio"]
  }
};

const roomScene = document.querySelector(".room-scene");
const roomLabel = document.querySelector(".room-label");
const roomTitle = document.querySelector("#room-title");
const roomDescription = document.querySelector("#room-description");
const roomList = document.querySelector("#room-list");

document.querySelectorAll("[data-room]").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll("[data-room]").forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-selected", "false");
  });
  button.classList.add("active");
  button.setAttribute("aria-selected", "true");
  const room = roomContent[button.dataset.room];
  roomScene.className = `room-scene ${button.dataset.room}`;
  roomLabel.textContent = room.label;
  roomTitle.textContent = room.title;
  roomDescription.textContent = room.description;
  roomList.innerHTML = room.items.map((item) => `<li>${item}</li>`).join("");
}));

const form = document.querySelector("#visit-form");
const formNote = document.querySelector("#form-note");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "Visit request demonstrated — no personal information has been sent.";
});
