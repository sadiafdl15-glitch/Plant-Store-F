// date time js starts

function updateDateTime() {

    let dateTime = document.querySelector("#datetime");

    if (dateTime) {

        dateTime.innerHTML = new Date().toLocaleString();

    }

}

updateDateTime();
setInterval(updateDateTime, 1000);




// plant matchmaaker quiz
function recommendPlant() {

    let sunlight = document.getElementById("sunlight").value;

    let care = document.getElementById("care").value;

    let pet = document.getElementById("pet").value;

    let result = "";

    if (sunlight == "Low") {

        result = "🌿 Snake Plant";

    }

    else if (sunlight == "Medium") {

        result = "🍃 Pothos";
    }
    else {
        result = "🌴 Monstera";
    }

    if (pet == "Yes") {
        result = "🌱 Spider Plant";
    }
    if (care == "High") {
        result = "🌺 Calathea";
    }

    document.getElementById("result").innerHTML =

        "Recommended Plant: <strong>" + result + "</strong>";


}



// MEMBER BUTTON toggle (Homepage)

let memberBtn = document.querySelector(".memberBtn");
let memberShow = document.querySelector(".memberShow");

if (memberBtn && memberShow) {

    memberBtn.addEventListener("click", function () {

        if (memberShow.classList.toggle("active")) {

            memberBtn.innerHTML = "Hide Membership Benefits";
        } else {
            memberBtn.innerHTML = "Show Membership Benefits";
        }

    });

}



// Live Chat
function toggleChat() {

    let chatBox = document.getElementById("chatBox");

    if (chatBox.style.display == "block") {

        chatBox.style.display = "none";

        document.getElementById("reply").innerHTML = "";

        document.getElementById("message").value = "";

    } else {

        chatBox.style.display = "block";

    }

}

function closeChat() {

    document.getElementById("chatBox").style.display = "none";


    document.getElementById("reply").innerHTML = "";

    document.getElementById("message").value = "";

}




function sendMessage() {

    let text = document.getElementById("message").value;

    if (text == "") {

        document.getElementById("reply").innerHTML = "Please type a message.";

    }

    else {

        document.getElementById("reply").innerHTML = "Thank you! Our Plant Specialist will reply shortly.";

        document.getElementById("message").value = "";

    }

}



// addcart product page

let cart = 0;

const plantPrice = 30;

function addCart() {

    cart++;

    document.getElementById("cartCount").innerHTML = cart;

    let pot = document.getElementById("pot").value;

    let stand = document.getElementById("stand").value;

    document.getElementById("potResult").innerHTML = pot;

    document.getElementById("standResult").innerHTML = stand;

    // Calculate subtotal
    let total = plantPrice * cart;

    // Display subtotal
    document.getElementById("subtotal").innerHTML = "$" + total;

}




// after submission popup appear (Contact page)

let submitBtn = document.querySelector('.submitBtn');

function handleSubmit() {
    alert('Your form has been submitted successfully!');
}

if (submitBtn) {
    submitBtn.addEventListener("click", handleSubmit);
}

// form validation (Contact page)

function validateForm() {

    let email = document.forms["myForm"]["email"].value;

    let message = document.forms["myForm"]["message"].value;

    if (name == "" || email == "" || message == "") {

        alert("All fields must be filled out")
    }

}

