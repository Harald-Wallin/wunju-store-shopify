console.log ("currency.js laddat");

function currencySelector(){

    const currencySelected = document.querySelector("#display-currency");

    console.log("Currency Selector:", currencySelected);

    //Om valutaväljaren saknas på sidan > avsluta
    if (!currencySelected){
        return;
    }

    //"change" = typen av event, ungefär onChange
    currencySelected.addEventListener("change", (event)=>{
        const selectedCurrency = event.target.value;
        console.log("selected currency:", selectedCurrency);
    })
}

currencySelector();