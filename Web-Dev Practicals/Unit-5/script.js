document.getElementById("hello").addEventListener("click", function () {
  document.getElementById("message").textContent = "Hello! Thanks for visiting my portfolio.";
});

// Loads details from student.json (works on GitHub Pages or a local server).
// If the file is opened directly, the text already written in HTML is shown.
function fillList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

fetch("student.json")
  .then(response => response.json())
  .then(data => {
    fillList("edu-list", data.education);
    fillList("skill-list", data.skills);
  })
  .catch(() => console.log("Showing default HTML content"));
