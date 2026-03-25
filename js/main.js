document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Alerta de Suscripción (Funciona en todas las páginas) ---
  const btnSubscribe = document.getElementById("btn-subscribe");
  if (btnSubscribe) {
    btnSubscribe.addEventListener("click", () => {
      // alert("Thank you for subscribing.");
      Swal.fire({
        title: "Success!",
        text: "Thank you for subscribing.",
        icon: "success",
        confirmButtonText: "OK",
      });
    });
  }

  // --- 2. Alertas de la Galería (Solo actúan si los botones existen) ---
  const btnAdd = document.getElementById("btn-add-cart");
  const btnClear = document.getElementById("btn-clear-cart");
  const btnOrder = document.getElementById("btn-process-order");

  if (btnAdd) {
    btnAdd.onclick = () =>
      btnAdd.addEventListener("click", () => {
        Swal.fire({
          title: "Success!",
          text: "Item added to the cart.",
          icon: "success",
          confirmButtonText: "OK",
        });
      });
  }

  if (btnClear) {
    btnClear.onclick = () =>
      btnClear.addEventListener("click", () => {
        Swal.fire({
          title: "Success!",
          text: "Cart cleared.",
          icon: "success",
          confirmButtonText: "OK",
        });
      });
  }

  if (btnOrder) {
    btnOrder.onclick = () =>
      btnOrder.addEventListener("click", () => {
        Swal.fire({
          title: "Success!",
          text: "Thank you for your order.",
          icon: "success",
          confirmButtonText: "OK",
        });
      });
  }

  const inputName = document.getElementById("tvName");
  const inputMessage = document.getElementById("taMessage");

  const btnContact = document.getElementById("btn-submit-contact");

  btnContact.addEventListener("click", function (event) {
    event.preventDefault();

    inputName.classList.remove("input-error");
    inputMessage.classList.remove("input-error");

    const nameValue = inputName.value.trim();
    const messageValue = inputMessage.value.trim();

    let hasError = false;

    if (nameValue === "") {
      inputName.classList.add("input-error");
      hasError = true;
    }

    if (messageValue === "") {
      inputMessage.classList.add("input-error");
      hasError = true;
    }

    if (hasError) {
      Swal.fire({
        title: "Success!",
        text: "Please fill in the highlighted fields (in red) before sending.",
        icon: "error",
        confirmButtonText: "OK",
      });
    } else {
      Swal.fire({
        title: "Success!",
        text:
          "Thank you, " +
          nameValue +
          "! Your message has been sent to Bloom Valley Nursery.",
        icon: "success",
        confirmButtonText: "OK",
      });

      inputName.value = "";
      inputMessage.value = "";
    }
  });
});
