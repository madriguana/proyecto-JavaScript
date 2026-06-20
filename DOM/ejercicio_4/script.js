// 1.1 Evento click en el botón con id btnToClick
const btn = document.getElementById("btnToClick");
btn.addEventListener("click", function(event) {
  console.log("Evento click:", event);
});

// 1.2 Evento focus en el input con class "focus"
const focusInput = document.querySelector(".focus");
focusInput.addEventListener("focus", function() {
  console.log("Valor del input focus:", focusInput.value);
});

// 1.3 Evento input en el input con class "value"
const valueInput = document.querySelector(".value");
valueInput.addEventListener("input", function() {
  console.log("Valor del input:", valueInput.value);
});