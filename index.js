const BASE_URL =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

  document.addEventListener('DOMContentLoaded', function () {
    const dropdowns = document.querySelectorAll("#selectFrom, #selectTo");
    console.log(dropdowns.length);

    for(let selection of dropdowns) {
        for(let code in countryList) {
            let newOption = document.createElement("option");
            newOption.innerText = code;
            newOption.value = code;
            selection.append(newOption);
        }

        selection.addEventListener("change", (evt) => {
            updateFlag(evt.target);
        });
    }

    const updateFlag = (element) => {
        let code = element.value;
        let countryCode = countryList[code];
        let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
        let img = element.parentElement.parentElement.parentElement.querySelector("img");
        img.src = newSrc;
    }


    const btn = document.querySelector(".btn");
    btn.addEventListener("click",async (evt) => {
        evt.preventDefault();
        let amount = document.querySelector("#num").value;
        let amountValue = amount.value;
        if(amountValue == "" || amountValue < 1) {
            amountValue = 1;
            amount.value = "1";
        }
        console.log(document.querySelector("#num2").value);
        
        const fromCurr = document.querySelector("#selectFrom");
        const toCurr = document.querySelector("#selectTo");
        console.log(fromCurr);
        const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
        
        
        let response = await fetch(URL);
        let data = await response.json();
        let rate = data[toCurr.value.toLowerCase()];
        
        let final = amountValue*rate;
        document.querySelector("#num2").value = final;
    });
    
});

