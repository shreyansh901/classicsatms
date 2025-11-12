document.addEventListener("DOMContentLoaded", function () {
  // NAME
  const nameInput = document.querySelector(".name-input");
  const nameOutput = document.querySelector(".name-output");
  const nameEmptyError = nameInput.nextElementSibling;
  const nameInvalidError = nameEmptyError.nextElementSibling;

  nameInput.addEventListener("input", function () {
    nameOutput.textContent = nameInput.value || "JANE APPLESEED";
  });

  nameInput.addEventListener("blur", function () {
    if (nameInput.value.trim() === "") {
      nameEmptyError.style.display = "block";
    } else {
      nameEmptyError.style.display = "none";
    }
    if (
      !/^[A-Za-z\s]*$/.test(nameInput.value) &&
      nameInput.value.trim() !== ""
    ) {
      nameInvalidError.style.display = "block";
    } else {
      nameInvalidError.style.display = "none";
    }
  });

  nameInput.addEventListener("focus", function () {
    nameEmptyError.style.display = "none";
    nameInvalidError.style.display = "none";
  });

  // CARD NUMBER
  const numberInput = document.querySelector(".number-input");
  const numberOutput = document.querySelector(".number-output");
  const numberEmptyError = numberInput.nextElementSibling;
  const numberInvalidError = numberEmptyError.nextElementSibling;

  function formatCardNumber(value) {
    return value
      .replace(/\D/g, "")
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }

  numberInput.addEventListener("input", function () {
    let formatted = formatCardNumber(numberInput.value);
    numberInput.value = formatted;
    numberOutput.textContent = formatted || "0000 0000 0000 0000";
  });

  numberInput.addEventListener("blur", function () {
    if (numberInput.value.replace(/\s/g, "") === "") {
      numberEmptyError.style.display = "block";
    } else {
      numberEmptyError.style.display = "none";
    }
    if (
      !/^[0-9\s]*$/.test(numberInput.value) &&
      numberInput.value.replace(/\s/g, "") !== ""
    ) {
      numberInvalidError.style.display = "block";
    } else {
      numberInvalidError.style.display = "none";
    }
  });

  numberInput.addEventListener("focus", function () {
    numberEmptyError.style.display = "none";
    numberInvalidError.style.display = "none";
  });

  // EXPIRY MONTH/YEAR
  const monthInput = document.querySelector(".month-input");
  const monthOutput = document.querySelector(".month-output");
  const yearInput = document.querySelector(".year-input");
  const yearOutput = document.querySelector(".year-output");
  const dateEmptyError = monthInput.parentElement.querySelector(".error.empty");
  const dateInvalidError = dateEmptyError.nextElementSibling;

  monthInput.addEventListener("input", function () {
    monthOutput.textContent = monthInput.value || "00";
  });

  yearInput.addEventListener("input", function () {
    yearOutput.textContent = yearInput.value || "00";
  });

  function validateDateField(field, min, max) {
    let v = field.value.replace(/\D/g, "");
    if (v.length && (+v < min || +v > max)) v = min.toString().padStart(2, "0");
    field.value = v;
  }

  monthInput.addEventListener("blur", function () {
    if (monthInput.value === "" || yearInput.value === "") {
      dateEmptyError.style.display = "block";
    } else {
      dateEmptyError.style.display = "none";
    }
    if (
      (!/^[0-9]{2}$/.test(monthInput.value) ||
        !/^[0-9]{2}$/.test(yearInput.value)) &&
      monthInput.value !== "" &&
      yearInput.value !== ""
    ) {
      dateInvalidError.style.display = "block";
    } else {
      dateInvalidError.style.display = "none";
    }
    validateDateField(monthInput, 1, 12);
  });

  yearInput.addEventListener("blur", function () {
    monthInput.dispatchEvent(new Event("blur")); // run validation together
  });

  monthInput.addEventListener("focus", function () {
    dateEmptyError.style.display = "none";
    dateInvalidError.style.display = "none";
  });
  yearInput.addEventListener("focus", function () {
    dateEmptyError.style.display = "none";
    dateInvalidError.style.display = "none";
  });

  // CVC
  const cvcInput = document.querySelector(".cvc-input");
  const cvcOutput = document.querySelector(".cvc-output");
  const cvcEmptyError = cvcInput.nextElementSibling;
  const cvcInvalidError = cvcEmptyError.nextElementSibling;

  cvcInput.addEventListener("input", function () {
    cvcOutput.textContent = cvcInput.value || "000";
  });

  cvcInput.addEventListener("blur", function () {
    if (cvcInput.value === "") {
      cvcEmptyError.style.display = "block";
    } else {
      cvcEmptyError.style.display = "none";
    }
    if (!/^[0-9]{3}$/.test(cvcInput.value) && cvcInput.value !== "") {
      cvcInvalidError.style.display = "block";
    } else {
      cvcInvalidError.style.display = "none";
    }
  });

  cvcInput.addEventListener("focus", function () {
    cvcEmptyError.style.display = "none";
    cvcInvalidError.style.display = "none";
  });

  // Submission
  window.chkForm = function () {
    let valid =
      nameInput.value.trim() &&
      /^[A-Za-z\s]+$/.test(nameInput.value) &&
      numberInput.value.replace(/\s/g, "").length === 16 &&
      /^[0-9\s]+$/.test(numberInput.value) &&
      monthInput.value.length === 2 &&
      yearInput.value.length === 2 &&
      /^[0-9]{2}$/.test(monthInput.value) &&
      /^[0-9]{2}$/.test(yearInput.value) &&
      cvcInput.value.length === 3 &&
      /^[0-9]{3}$/.test(cvcInput.value);

    if (valid) {
      document.querySelector(".form").style.display = "none";
      document.querySelector(".thank-you").style.display = "block";
    }
    return false; // Prevent real submit
  };
});
