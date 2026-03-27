let count = 0;

const incBtn = document.querySelector(".Increment");
const decBtn = document.querySelector(".Decrement");
const resetBtn = document.querySelector(".Reset");

const display = document.querySelector(".count");

display.textContent = "Count: " + count;

function updateDisplay() {
  display.textContent = "Count: " + count;
}

incBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

decBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
  }
  else{
    alert("❗Reached limit...!")
  }
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  if(count===0){
    alert("Counter is in reset state..!");
  }
  else
  count = 0;
  updateDisplay();
});