 
    (function() {
      // Get DOM elements
      const widthInput = document.getElementById('width');
      const lengthInput = document.getElementById('length');
      const rateInput = document.getElementById('rate');
      const areaOutput = document.getElementById('areaOutput');
      const billOutput = document.getElementById('billOutput');
      const resetBtn = document.getElementById('resetBtn');

      // Helper to sanitize inputs (non-negative, NaN → 0)
      function getSanitizedValue(inputElement) {
        const val = parseFloat(inputElement.value);
        return (isNaN(val) || val < 0) ? 0 : val;
      }

      // Update error class (if negative)
      function updateErrorState(inputElement) {
        const val = parseFloat(inputElement.value);
        if (!isNaN(val) && val < 0) {
          inputElement.classList.add('error');
        } else {
          inputElement.classList.remove('error');
        }
      }

      // Main calculation function
      function updateResults() {
        // Update error classes for all inputs
        updateErrorState(widthInput);
        updateErrorState(lengthInput);
        updateErrorState(rateInput);

        // Get sanitized numbers
        const w = getSanitizedValue(widthInput);
        const l = getSanitizedValue(lengthInput);
        const r = getSanitizedValue(rateInput);

        // Compute area and bill
        const area = w * l;
        const bill = area * r;

        // Update displays
        areaOutput.textContent = area.toFixed(2) + ' ft²';
        billOutput.textContent = 'Rs ' + bill.toFixed(2);
      }

      // Attach input events
      widthInput.addEventListener('input', updateResults);
      lengthInput.addEventListener('input', updateResults);
      rateInput.addEventListener('input', updateResults);

      // Reset all fields
      resetBtn.addEventListener('click', function() {
        widthInput.value = '';
        lengthInput.value = '';
        rateInput.value = '';

        // Manually remove error classes (empty string is not negative)
        widthInput.classList.remove('error');
        lengthInput.classList.remove('error');
        rateInput.classList.remove('error');

        // Recalculate to show zeros
        updateResults();
      });

      // Initial calculation (in case of pre-filled values, but they are empty)
      updateResults();
    })();
