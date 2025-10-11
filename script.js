
    // Initialize counter value
    let count = 0;

    // Select elements
    const counterDisplay = document.getElementById("counter");
    const increaseBtn = document.getElementById("increaseBtn");
    const decreaseBtn = document.getElementById("decreaseBtn");
    const resetBtn = document.getElementById("resetBtn");

    // Functions
    function increase() {
      count++;
      counterDisplay.textContent = count;
    }

    function decrease() {
      if (count > 0) {
        count--;
        counterDisplay.textContent = count;
      }
    }

    function reset() {
      count = 0;
      counterDisplay.textContent = count;
    }

    // Run functions when buttons are clicked
    increaseBtn.addEventListener("click", increase);
    decreaseBtn.addEventListener("click", decrease);
    resetBtn.addEventListener("click", reset);
  