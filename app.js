// Select all adopt buttons
let buttons = document.querySelectorAll(".adopt-btn");

// Select all cards
let cards = document.querySelectorAll(".card");

// Adoption counter
let adoptedCount = 0;

// Create counter display
let counter = document.createElement("h3");
counter.innerText = "Pets Adopted: 0";
counter.style.textAlign = "center";
counter.style.color = "#cf6e7e";

// Insert counter before footer
let footer = document.querySelector("h4");
document.body.insertBefore(counter, footer);


// Add click event to each button
buttons.forEach((btn, index) => {

    btn.addEventListener("click", function () {

        adoptedCount++;
        counter.innerText = `Pets Adopted: ${adoptedCount}`;

        // Get pet name automatically
        let petName = cards[index].querySelector("h3").innerText;

        alert(`You adopted ${petName} ❤️`);

        // Style changes after adoption
        cards[index].style.opacity = "0.6";
        btn.innerText = "Adopted ❤️";
        btn.disabled = true;
    });

});
