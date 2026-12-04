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

function currencySelector(){

    const currencySelected = document.querySelector("#display-currency");

    console.log("Currency Selector:", currencySelected);

    //Om valutaväljaren saknas på sidan > avsluta
    if (!currencySelected){
        return;
    }

    //"change" = typen av event, ungefär onChange
    currencySelected.addEventListener("change", async (event)=>{

        const selectedCurrency = event.target.value;

        console.log("selected currency:", selectedCurrency);

        try{

            const rate = await fetchExchangeRate(selectedCurrency);
            console.log("1 SEK =", rate.toFixed(2), selectedCurrency);

        } catch (error){

            console.error("Could not load exchange rate:", error.message);
        }

        
    })
}

currencySelector();