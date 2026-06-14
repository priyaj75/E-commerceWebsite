let buttons = document.querySelectorAll("button");
let cartCount = 0;

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        cartCount++;
        document.getElementById("cart-count").innerText = cartCount;

        alert("Product added to cart successfully!");
    });
});