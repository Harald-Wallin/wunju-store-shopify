console.log ("currency.js laddat");

async function fetchExchangeRate(currency){

    //Om valutan = kronor > pris x 1
    if (currency=== "SEK"){
        return 1;
    }

    const response = await fetch(
        `https://api.frankfurter.dev/v2/rate/sek/${currency.toLowerCase()}`
    );

    if (!response.ok){
        throw new Error (`Could not load exchange rate: ${response.status}`);
    }

    const frankfurterData = await response.json();

    return frankfurterData.rate;
}

function updateConvertedPrices(currency, rate){
    
    const priceElements = document.querySelectorAll("[data-price-minor]");

    for (const priceElement of priceElements){

        /*if(currency === "SEK"){
            priceElement.textContent = "";
        }else{
            const priceInSek = Number(priceElement.dataset.priceMinor) / 100;
            const convertedPrice = priceInSek * rate;

            priceElement.textContent = `(approx. ${convertedPrice.toFixed(2)} ${currency})`;
        } */

            const priceInSek = Number(priceElement.dataset.priceMinor) / 100;
            const convertedPrice = priceInSek * rate;

            priceElement.textContent = `${convertedPrice.toFixed(2)} ${currency}`;
        
    }
}

function currencySelector() {

    const currencySelected = document.querySelector("#display-currency");

    if (!currencySelected) {
        return;
    }

    //localStorage för vald valuta
    const savedCurrency = localStorage.getItem("displayCurrency");

    //lat förkortning
    const sc = savedCurrency;

    if (sc === "SEK" || sc === "EUR" || sc === "USD"){
        currencySelected.value = savedCurrency;
    }


    async function updatePricesForSelectedCurrency() {

        const selectedCurrency = currencySelected.value;

        //default
        updateConvertedPrices("SEK", 1);

        try {
            const rate = await fetchExchangeRate(selectedCurrency);

            //kontrollera att kunden inte hunnit välja en annan valuta
            if (currencySelected.value === selectedCurrency) {
                updateConvertedPrices(selectedCurrency, rate);

                console.log("1 SEK =", rate.toFixed(2), selectedCurrency);
            }

        } catch (error) {
            console.error("Could not load exchange rate:", error.message);
        }
    }

    currencySelected.addEventListener("change", () => {

        //spara valet i localstorage/browser
        localStorage.setItem("displayCurrency", currencySelected.value);

        updatePricesForSelectedCurrency();
    });

    //sida öppnas > uppdatera priser
    updatePricesForSelectedCurrency();
}


currencySelector();