const detailButtons = document.querySelectorAll(".details-btn");

console.log(detailButtons);

detailButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        alert("Internship details will be shown here.");

    });

});



const modal = document.getElementById("details-modal");

const modalClose = document.getElementById("modal-close");

const modalTitle = document.getElementById("modal-title");

const modalProgram = document.getElementById("modal-program");

const modalDuration = document.getElementById("modal-duration");

const modalLocation = document.getElementById("modal-location");

const modalStipend = document.getElementById("modal-stipend");

const modalDate = document.getElementById("modal-date");


console.log("Buttons:", detailButtons.length);

console.log("Modal:", modal);


detailButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();


        const card = button.closest(".internship-card");


        const title =
            card.querySelector("h2").textContent;
        
        const internshipName =
            card.querySelector("h2").textContent.trim();


        const program =
            card.querySelector(".program-type").textContent;


        const details =
            card.querySelectorAll(".internship-details li");


        const duration =
            details[0].textContent
            .replace("Duration:", "")
            .trim();


        const location =
            details[1].textContent
            .replace("Location:", "")
            .trim();


        const stipend =
            details[2].textContent
            .replace("Stipend:", "")
            .trim();


        const date =
            details[3].textContent
            .replace("Start Date:", "")
            .trim();


        modalTitle.textContent = title;

        modalProgram.textContent = program;

        selectedInternship.value = internshipName;

        modalDuration.textContent = duration;

        modalLocation.textContent = location;

        modalStipend.textContent = stipend;

        modalDate.textContent = date;


        modal.style.display = "flex";

    });

});


modalClose.addEventListener("click", function() {

    modal.style.display = "none";

});

// ==========================================
// APPLICATION FORM
// ==========================================

const applyButton =
    document.getElementById("apply-btn");

const applicationSection =
    document.getElementById("application-section");

const applicationForm =
    document.getElementById("application-form");

const selectedInternship =
    document.getElementById("selected-internship");

const successMessage =
    document.getElementById("success-message");


// ==========================================
// APPLY NOW BUTTON
// ==========================================

applyButton.addEventListener("click", function() {

    // Close modal

    modal.style.display = "none";


    // Show application form

    applicationSection.scrollIntoView({
        behavior: "smooth"
    });

});

applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Show success message

    successMessage.style.display = "block";


    // Reset form

    applicationForm.reset();


    // Scroll to success message

    successMessage.scrollIntoView({
        behavior: "smooth"
    });

});


// ==========================================
// CLOSE MODAL WITH ESCAPE KEY
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        modal.style.display = "none";

    }

});