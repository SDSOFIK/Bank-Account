

// deposit  popup open


    const popup = document.getElementById("popup")
    function deposit(){
   popup.style.display = "none";

    }
    
function closeModal(){
    popup.classList.add("hidden")
}


// deposit condition

const amount = document.getElementById("amount");
const message = document.getElementById("message");

amount.addEventListener("keyup", ()=>{

    let value = Number(amount.value);

    if(value % 500 !== 0 || value <=0 ){

        message.innerHTML = "✕ Please Enter x 500 TK";
        message.classList.remove("text-green-600");
        message.classList.add("text-red-600");

    }
    else{

        message.innerHTML = "✓  Valid Amount";
        message.classList.remove("text-red-600");
        message.classList.add("text-green-600");    

    }

});