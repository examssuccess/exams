var presentDate, presentHour, greeting;

presentDate = new Date();
presentDate.getDate();

presentHour = presentDate.getHours();

if (presentHour < 12) {
  greeting = "Good morning.";
} else if (presentHour >= 12 && presentHour < 16) {
  greeting = "Good afternoon.";
} else if (presentHour >= 16 && presentHour <= 24) {
  greeting = "Good evening.";
}

document.getElementById("greetings").innerHTML = greeting;

document.addEventListener("DOMContentLoaded", function () {
            const el = document.getElementById("user-datetime");
            if (!el) return;

            function updateDateTime() {
              const now = new Date();
              el.textContent =
                new Intl.DateTimeFormat(undefined, {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  second: "2-digit",
                  timeZoneName: "short",
                }).format(now) + ".";
            }

            updateDateTime();
            setInterval(updateDateTime, 1000);
});
          

// Solutions to the Questions
function solutions(solution) {
  var e = document.getElementById(solution);
  if (e.style.display === "block" || e.style.display === "")
    e.style.display = "none";
  else e.style.display = "block";
}

// Answers to the Questions
function answers(answer) {
  var e = document.getElementById(answer);
  if (e.style.display === "block" || e.style.display === "")
    e.style.display = "none";
  else e.style.display = "block";
}

// Script to open and close sidebar
function w3_open() {
  document.getElementById("mySidebar").style.display = "block";
  document.getElementById("myOverlay").style.display = "block";
}

function w3_close() {
  document.getElementById("mySidebar").style.display = "none";
  document.getElementById("myOverlay").style.display = "none";
}

// Modal Image Gallery
function onClick(element) {
  document.getElementById("img01").src = element.src;
  document.getElementById("modal01").style.display = "block";
  var captionText = document.getElementById("caption");
  captionText.innerHTML = element.alt;
}

// Select all sidebar links
  const sidebarLinks = document.querySelectorAll('#mySidebar .w3-bar-item');

  sidebarLinks.forEach(link => {
    link.addEventListener('click', function () {
      // Remove 'active' class from all links
      sidebarLinks.forEach(el => el.classList.remove('w3-active'));

      // Add 'active' class to clicked link
      this.classList.add('w3-active');
    });
  });
