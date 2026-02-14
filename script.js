// Dynamic Year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll to Products Section
function scrollToProducts() {
    document.getElementById("products").scrollIntoView({ behavior: 'smooth' });
}

// Add to Cart Function
function addToCart(productName) {
    alert(productName + " has been added to your cart!");
}

// Contact Form Validation
function validateContactForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill in all required fields.");
        return false;
    }

    alert("Thank you for contacting us!");
    return true;
}

