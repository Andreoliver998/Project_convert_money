const buttonConvert = document.getElementById("convert-button");
const selectElement = document.getElementById("destination-convert");

async function convertCurrency() {
  const inputAmount = document.getElementById("input-value").value;
  const currencyValueToConvert = document.querySelector(
    ".currency-value-to-convert",
  );
  const currencyValueToConverted = document.querySelector(".currency-value");
  // asycn await -->> Requisição assíncrona
  const data = await fetch(
    "https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,GBP-BRL",
  ).then((res) => res.json());



  const eurotoday = data.EURBRL.high
  const dolartoday = data.USDBRL.high
  const libratoday = data.GBPBRL.high

  // AXIOS

  if (selectElement.value === "Dólar") {
    currencyValueToConverted.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(inputAmount / dolartoday);
  }

  if (selectElement.value === "Euro") {
    const convertedEuro = inputAmount / eurotoday;
    currencyValueToConverted.innerHTML = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(inputAmount / eurotoday);
  }

  if (selectElement.value === "Libra") {
    const convertedLibra = inputAmount / libratoday;
    currencyValueToConverted.innerHTML = new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
    }).format(inputAmount / libratoday);
  }

  currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(inputAmount);
}

function changeCurrency() {
  const changeCurrencyName = document.querySelector(".currency-value-name");
  const changeCurrencyImage = document.querySelector(".img-value-main");

  if (selectElement.value === "Dólar") {
    changeCurrencyName.innerHTML = "Dólar";
    changeCurrencyImage.src = "../assets/Dollar.png";
  }
  if (selectElement.value === "Euro") {
    changeCurrencyName.innerHTML = "Euro";
    changeCurrencyImage.src = "../assets/Euro.png";
  }
  if (selectElement.value === "Libra") {
    changeCurrencyName.innerHTML = "Libra";
    changeCurrencyImage.src = "../assets/Libra.png";
  }
}

buttonConvert.addEventListener("click", convertCurrency);
selectElement.addEventListener("change", changeCurrency);
