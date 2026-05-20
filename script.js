/* GO TO REGISTER PAGE */

function goToRegister(){

    window.location.href = "register.html";

}


/* REGISTER FORM SUBMISSION */

document.addEventListener("DOMContentLoaded", function(){

    const form = document.getElementById("myForm");

    /* IF WE ARE NOT ON register.html */
    if(!form){
        return;
    }

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const formData = new FormData();

        /* NAME FIELD */
        formData.append(
            "entry.1877493628",
            document.getElementById("Full Name").value
        );

        /* EMAIL FIELD */
        formData.append(
            "entry.1237359969",
            document.getElementById("Phone number").value
        );

        fetch(

            "https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse",

            {
                method:"POST",
                mode:"no-cors",
                body:formData
            }

        )

        .then(function(){

            /* THANK YOU MESSAGE */

            document
            .getElementById("thankYou")
            .style.display = "block";

            /* RESET FORM */

            form.reset();

        })

        .catch(function(){

            alert("Something went wrong.");

        });

    });

});