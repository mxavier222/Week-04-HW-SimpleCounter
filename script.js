
    // Initial count value
    let count = 0;

    const counterDisplay = document.getElementById("counter");
    const increaseBtn = document.getElementById("increaseBtn");
    const decreaseBtn = document.getElementById("decreaseBtn");
    const resetBtn = document.getElementById("resetBtn");

    // Functions
    function increase() {
      count++;
      counterDisplay.textContent = count;
    }
// Decrease function
    function decrease() {
      if (count > 0) {
        count--;
        counterDisplay.textContent = count;
      }
    }
// Reset function
    function reset() {
      count = 0;
      counterDisplay.textContent = count;
    }
    increaseBtn.addEventListener("click", increase);
    decreaseBtn.addEventListener("click", decrease);
    resetBtn.addEventListener("click", reset);
  