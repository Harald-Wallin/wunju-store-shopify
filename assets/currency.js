const currencySelect = document.querySelector("#display-currency");

//Om currencySelect innehåller oglitigt värde
if(!currencySelect){

    return error("Invalid currency!");
}else{
    
    //"change" = typen av envent, ungefär onChange
    currencySelect.addEventListener("change", (event) =>{
        const selectedCurrency = event.target.value;

        console.log("selected currency:", selectedCurrency);
    })
}