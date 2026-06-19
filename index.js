const myCheckBox= document.getElementById("myCheckbox");
const visaBtn = document.getElementById("visaBtn");
const mastercardBtn = document.getElementById("mastercardBtn");
const paypalBtn = document.getElementById("paypalBtn");
const subResult = document.getElementById("subresult");
const mySubmit = document.getElementById("mySubmit");
const paymentResult = document.getElementById("paymentresult");

mySubmit.onclick = function(){
    if(myCheckBox.checked){
        subResult.textContent = 'You are subscribed!';
    } else {
        subResult.textContent = 'You are not subscribed!';
    }

    if (visaBtn.checked){
        paymentResult.textContent = 'You have selected Visa as your payment method.';
    }
    else if (mastercardBtn.checked){
        paymentResult.textContent = 'You have selected Mastercard as your payment method.';
    }
    else if (paypalBtn.checked){
        paymentResult.textContent = 'You have selected PayPal as your payment method.';
    }
    else{
        paymentResult.textContent = 'You must select a payment method.';
    }
}
