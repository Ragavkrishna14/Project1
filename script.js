const dashboardData = {};

// collect ratings
document.querySelectorAll(".star").forEach(starRow => {
  const key = starRow.dataset.key;
  const radios = starRow.querySelectorAll("input");

  radios.forEach((radio, index) => {
    radio.addEventListener("change", () => {
      dashboardData[key] = 5 - index; // RTL logic
    });
  });
});

// submit form
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault(); // stop page reload

  // save to localStorage
  localStorage.setItem("ratings", JSON.stringify(dashboardData));

  // redirect to dashboard
  window.location.href = "dash.html";
}); 
