// Sample timetable data. Replace these entries with your college's actual schedule.
const timetable = [
  {day:"Monday", start:"09:00 AM", end:"10:00 AM", subject:"Data Structures & Algorithms", code:"IT301", faculty:"Dr. Meera", room:"B-204"},
  {day:"Monday", start:"10:00 AM", end:"11:00 AM", subject:"Database Management Systems", code:"IT302", faculty:"Prof. Sharma", room:"B-206"},
  {day:"Monday", start:"11:30 AM", end:"12:30 PM", subject:"Discrete Mathematics", code:"MA301", faculty:"Dr. Arora", room:"A-102"},
  {day:"Monday", start:"01:30 PM", end:"02:30 PM", subject:"Computer Organization", code:"IT303", faculty:"Prof. Singh", room:"B-204"},
  {day:"Tuesday", start:"09:00 AM", end:"10:00 AM", subject:"Artificial Intelligence", code:"IT304", faculty:"Dr. Meera", room:"C-101"},
  {day:"Tuesday", start:"10:00 AM", end:"11:00 AM", subject:"Data Structures & Algorithms", code:"IT301", faculty:"Dr. Meera", room:"B-204"},
  {day:"Tuesday", start:"11:30 AM", end:"12:30 PM", subject:"Ergonomics", code:"HS301", faculty:"Prof. Das", room:"A-105"},
  {day:"Wednesday", start:"09:00 AM", end:"10:00 AM", subject:"Database Management Systems", code:"IT302", faculty:"Prof. Sharma", room:"B-206"},
  {day:"Wednesday", start:"10:00 AM", end:"11:00 AM", subject:"Artificial Intelligence", code:"IT304", faculty:"Dr. Meera", room:"C-101"},
  {day:"Wednesday", start:"01:30 PM", end:"03:30 PM", subject:"DSA Lab", code:"IT351", faculty:"Mr. Verma", room:"Lab 2"},
  {day:"Thursday", start:"09:00 AM", end:"10:00 AM", subject:"Discrete Mathematics", code:"MA301", faculty:"Dr. Arora", room:"A-102"},
  {day:"Thursday", start:"10:00 AM", end:"11:00 AM", subject:"Computer Organization", code:"IT303", faculty:"Prof. Singh", room:"B-204"},
  {day:"Friday", start:"09:00 AM", end:"10:00 AM", subject:"Artificial Intelligence", code:"IT304", faculty:"Dr. Meera", room:"C-101"},
  {day:"Friday", start:"10:00 AM", end:"11:00 AM", subject:"Database Management Systems", code:"IT302", faculty:"Prof. Sharma", room:"B-206"},
  {day:"Friday", start:"11:30 AM", end:"12:30 PM", subject:"Ergonomics", code:"HS301", faculty:"Prof. Das", room:"A-105"}
];

const colors = ["#9486e5", "#e9a66f", "#6db99b", "#75a7d8", "#d98eb1"];
const daysOrder = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

function renderToday() {
  const today = "Monday"; // Change this to new Date().toLocaleDateString('en-US',{weekday:'long'}) for live day.
  const classes = timetable.filter(item => item.day === today);
  document.getElementById("classes-count").textContent = classes.length;
  document.getElementById("next-class").textContent = classes[0]?.start || "No classes";
  document.getElementById("next-room").textContent = classes[0]?.room || "—";
  document.getElementById("today-list").innerHTML = classes.map((item, i) => `
    <article class="class-row">
      <div class="class-time">${item.start}<small>${item.end}</small></div>
      <div class="class-color" style="background:${colors[i % colors.length]}"></div>
      <div class="class-info"><strong>${item.subject}</strong><small>${item.code} · ${item.faculty}</small></div>
      <div class="room">⌂ ${item.room}</div>
    </article>`).join("") || '<p class="muted">No classes scheduled.</p>';
}

function renderTimetable(filter = "All") {
  const rows = timetable.filter(item => filter === "All" || item.day === filter)
    .sort((a,b) => daysOrder.indexOf(a.day) - daysOrder.indexOf(b.day));
  document.getElementById("timetable-body").innerHTML = rows.map(item => `
    <tr><td><span class="day-tag">${item.day}</span></td><td>${item.start} – ${item.end}</td>
    <td><strong>${item.subject}</strong><br><small>${item.code}</small></td>
    <td>${item.faculty}</td><td>${item.room}</td></tr>`).join("") ||
    '<tr><td colspan="5">No classes for this day.</td></tr>';
}

function renderSubjects() {
  const unique = [...new Map(timetable.map(item => [item.code, item])).values()];
  document.getElementById("subject-grid").innerHTML = unique.map((item, i) => `
    <article class="subject-card"><span class="subject-code">${item.code}</span>
    <h3>${item.subject}</h3><p>${item.faculty}</p></article>`).join("");
}

function showView(view) {
  document.querySelectorAll(".view").forEach(section => section.classList.add("hidden"));
  document.getElementById(`${view}-view`).classList.remove("hidden");
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  const titles = {dashboard:"Your dashboard", timetable:"My timetable", subjects:"My subjects"};
  document.getElementById("page-title").textContent = titles[view];
}

document.querySelectorAll(".nav-link").forEach(button => button.addEventListener("click", () => showView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => showView(button.dataset.go)));
document.getElementById("day-filter").addEventListener("change", event => renderTimetable(event.target.value));

renderToday();
renderTimetable();
renderSubjects();
