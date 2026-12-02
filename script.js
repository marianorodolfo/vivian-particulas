// Cole aqui o endereço completo do checkout, começando com https://.
const checkoutUrl = "";

const checkoutButton = document.querySelector("#checkout-button");
const checkoutStatus = document.querySelector("#checkout-status");

checkoutButton.addEventListener("click", () => {
  const checkoutAddress = checkoutUrl.trim();

  if (!checkoutAddress) {
    checkoutStatus.textContent = "Página em prévia. O link de compra ainda será adicionado.";
    return;
  }

  let destination;

  try {
    destination = new URL(checkoutAddress);
  } catch {
    checkoutStatus.textContent = "O link de compra está indisponível no momento.";
    return;
  }

  if (destination.protocol !== "https:") {
    checkoutStatus.textContent = "O link de compra está indisponível no momento.";
    return;
  }

  window.location.assign(destination.href);
});