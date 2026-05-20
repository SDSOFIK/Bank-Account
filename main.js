

// deposit  popup open


    const popup = document.getElementById("popup")
    function deposit(){
   popup.classList.remove("hidden")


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








// Withdraw  popup open

const totalBalaence = document.getElementById("total-Balance")
const Balance = document.getElementById("Balance")
const WithdrawPopup = document.getElementById("withdraw-popup")

totalBalaence.innerHTML =    Balance.innerText ;


function withdraw(){
    WithdrawPopup.classList.remove("hidden")
}

function withdrawClose(){
    WithdrawPopup.classList.add("hidden")
}


// Withdrow condition

const withdrawAmount = document.getElementById("withdrawAmount");
const withdrawMessage = document.getElementById("withdrawMessage");
const withdrawMessageBalance = document.getElementById("withdrawMessageBalance");

withdrawAmount.addEventListener("keyup", ()=>{
    let Balance1 = Number(Balance.innerText);
        let value = Number(withdrawAmount.value);


          if(value % 500 !== 0 || value <=0 ){

        withdrawMessage.innerHTML = "✕ Please Enter x 500 TK";
        withdrawMessage.classList.remove("text-green-600");
        withdrawMessage.classList.add("text-red-600");

    }

        else if (Balance1 < value) {
            withdrawMessageBalance.innerHTML = "No Balance"
            withdrawMessageBalance.classList.add("text-red-600");

        }
      

   
    else{

        withdrawMessage.innerHTML = "✓  Valid Amount";
        withdrawMessage.classList.remove("text-red-600");
        withdrawMessage.classList.add("text-green-600"); 
      withdrawMessageBalance.innerHTML = "";
  

    }

});