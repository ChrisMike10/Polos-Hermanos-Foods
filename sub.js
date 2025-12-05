if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", ready);
} else {
  ready();
}

function ready() {
  var removeCartItemButtons = document.getElementsByClassName("btn-remove");
  for (var i = 0; i < removeCartItemButtons.length; i++) {
    var button = removeCartItemButtons[i];
    button.addEventListener("click", removeCartItem);
  }

  var addToCartButtons = document.getElementsByClassName("cart-btn");
  for (var i = 0; i < addToCartButtons.length; i++) {
    var button = addToCartButtons[i];
    button.addEventListener("click", addToCartClicked);
  }
  updateCartDisplay();
}
// What displays in the cart when an add to cart button is clicked
function addToCartClicked(event) {
  var button = event.target;
  var shopItem = button.parentElement.parentElement.parentElement;
  var title = shopItem.getElementsByClassName("shop-item-title")[0].innerText;
  var price = shopItem.getElementsByClassName("shop-item-price")[0].innerText;

  // Replace the original button with quantity selector
  button.style.display = "none";

  // Create quantity selector
  var quantitySelector = document.createElement("div");
  quantitySelector.classList.add("cart-quantity");
  quantitySelector.innerHTML = `
    <button class="quantity-btn decrement">-</button>
    <span class="quantity-display">1</span>
    <button class="quantity-btn increment">+</button>
  `;

  // Insert quantity selector after the hidden button
  button.parentNode.insertBefore(quantitySelector, button.nextSibling);

  // Add event listeners to quantity buttons
  var decrementBtn = quantitySelector.querySelector(".decrement");
  var incrementBtn = quantitySelector.querySelector(".increment");
  var quantityDisplay = quantitySelector.querySelector(".quantity-display");

  let quantity = 1;

  function updateQuantityDisplay() {
    quantityDisplay.textContent = quantity;
  }

  decrementBtn.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      updateQuantityDisplay();
    } else {
      // Remove quantity selector and show original button
      quantitySelector.remove();
      button.style.display = "block";
      quantity = 1;
    }
  });

  incrementBtn.addEventListener("click", () => {
    quantity++;
    updateQuantityDisplay();
  });

  // Function to add item to cart and handle final actions
  finalizeButton.addEventListener("click", () => {
    // Remove any existing items of this title from the cart
    var cartItems = document.getElementsByClassName("cart-items")[0];
    var existingCartItems = cartItems.getElementsByClassName("cart-item-title");
    for (var i = existingCartItems.length - 1; i >= 0; i--) {
      if (existingCartItems[i].innerText === title) {
        existingCartItems[i].closest(".cart-row").remove();
      }
    }

    // Now add the specified quantity of items
    for (let i = 0; i < quantity; i++) {
      addItemToCart(title, price);
    }

    // Remove quantity selector and show original button
    quantitySelector.remove();
    button.style.display = "block";
  });
}

/*
function addToCartClicked(event) {
  var button = event.target;
  var shopItem = button.parentElement.parentElement.parentElement;
  var title = shopItem.getElementsByClassName("shop-item-title")[0].innerText;
  var price = shopItem.getElementsByClassName("shop-item-price")[0].innerText;

  // Replace the original button with quantity selector
  button.style.display = "none";

  // Create quantity selector
  var quantitySelector = document.createElement("div");
  quantitySelector.classList.add("quantity-selector");
  quantitySelector.innerHTML = `
    <button class="quantity-btn decrement">-</button>
    <span class="quantity-display">1</span>
    <button class="quantity-btn increment">+</button>
  `;

  // Insert quantity selector after the hidden button
  button.parentNode.insertBefore(quantitySelector, button.nextSibling);

  // Add event listeners to quantity buttons
  var decrementBtn = quantitySelector.querySelector(".decrement");
  var incrementBtn = quantitySelector.querySelector(".increment");
  var quantityDisplay = quantitySelector.querySelector(".quantity-display");

  let quantity = 1;

  function updateQuantityDisplay() {
    quantityDisplay.textContent = quantity;
  }

  decrementBtn.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      updateQuantityDisplay();
    } else {
      // Remove quantity selector and show original button
      quantitySelector.remove();
      button.style.display = "block";
      quantity = 1;
    }
  });

  incrementBtn.addEventListener("click", () => {
    quantity++;
    updateQuantityDisplay();
  });

  // Function to add item to cart and handle final actions
  function finalizeCart() {
    // First, remove any existing items of this title from the cart
    var cartItems = document.getElementsByClassName("cart-items")[0];
    var existingCartItems = cartItems.getElementsByClassName("cart-item-title");
    for (var i = existingCartItems.length - 1; i >= 0; i--) {
      if (existingCartItems[i].innerText === title) {
        existingCartItems[i].closest(".cart-row").remove();
      }
    }

    // Now add the specified quantity of items
    for (let i = 0; i < quantity; i++) {
      addItemToCart(title, price);
    }

    // Remove quantity selector and show original button
    quantitySelector.remove();
    button.style.display = "block";
  }

  // Add event listener to increment/decrement buttons to finalize cart
  incrementBtn.addEventListener("click", finalizeCart);
  decrementBtn.addEventListener("click", finalizeCart);
}
/*

function addToCartClicked(event) {
  var button = event.target;
  var shopItem = button.parentElement.parentElement.parentElement;
  var title = shopItem.getElementsByClassName("shop-item-title")[0].innerText;
  var price = shopItem.getElementsByClassName("shop-item-price")[0].innerText;

  // Replace the original button with quantity selector
  button.style.display = "none";

  // Create quantity selector
  var quantitySelector = document.createElement("div");
  quantitySelector.classList.add("quantity-selector");
  quantitySelector.innerHTML = `
    <button class="quantity-btn decrement">-</button>
    <span class="quantity-display">1</span>
    <button class="quantity-btn increment">+</button>
  `;

  // Insert quantity selector after the hidden button
  button.parentNode.insertBefore(quantitySelector, button.nextSibling);

  // Add event listeners to quantity buttons
  var decrementBtn = quantitySelector.querySelector(".decrement");
  var incrementBtn = quantitySelector.querySelector(".increment");
  var quantityDisplay = quantitySelector.querySelector(".quantity-display");

  let quantity = 1;

  decrementBtn.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      quantityDisplay.textContent = quantity;
    } else {
      // Remove quantity selector and show original button
      quantitySelector.remove();
      button.style.display = "block";
      quantity = 1;
    }
  });

  incrementBtn.addEventListener("click", () => {
    quantity++;
    quantityDisplay.textContent = quantity;
  });

  // Add to cart with initial quantity
  function addWithCurrentQuantity() {
    for (let i = 0; i < quantity; i++) {
      addItemToCart(title, price);
    }

    // Remove quantity selector and show original button
    quantitySelector.remove();
    button.style.display = "block";
  }

  // Add event listener to increment button to add to cart
  incrementBtn.addEventListener("click", addWithCurrentQuantity);
  decrementBtn.addEventListener("click", addWithCurrentQuantity);
}

/*
function addToCartClicked(event) {
  var button = event.target;
  var shopItem = button.parentElement.parentElement.parentElement;
  var title = shopItem.getElementsByClassName("shop-item-title")[0].innerText;
  var price = shopItem.getElementsByClassName("shop-item-price")[0].innerText;

  addItemToCart(title, price);
  updateCartTotal();
  updateCartDisplay();
} 
  */

function removeCartItem(event) {
  var buttonClicked = event.target;
  buttonClicked.closest(".cart-row").remove(); // Use closest to ensure correct element is removed
  updateCartTotal();
  updateCartDisplay();
}

function addItemToCart(title, price) {
  var cartSummary = document.getElementsByClassName("cart-summary")[0];
  var cartItems = cartSummary.getElementsByClassName("cart-items")[0];

  console.log("Adding item to cart:", title);
  console.log("Cart Summary element:", cartSummary);
  console.log("Cart Items element:", cartItems);

  // Check for duplicate items
  var cartItemNames = cartItems.getElementsByClassName("cart-item-title");
  for (var i = 0; i < cartItemNames.length; i++) {
    if (cartItemNames[i].innerText == title) {
      alert("This item is already added to the cart");
      return;
    }
  }

  // Create cart row
  var cartRow = document.createElement("div");
  cartRow.classList.add("cart-row");

  var cartRowContents = `
    <div class="cart-unit">
      <div class="cart-unit-left">
        <h3 class="cart-item-title">${title}</h3>
        <p class="cart-item-quantity"><span>1x</span>@${price}</p>
      </div>
      <img
        class="btn-remove"
        src="./assets/images/icon-remove-item.svg"
        alt=""
      />
    </div>
    <hr />`;

  cartRow.innerHTML = cartRowContents;
  cartItems.append(cartRow);

  // Add event listener for remove button
  cartRow
    .getElementsByClassName("btn-remove")[0]
    .addEventListener("click", removeCartItem);

  console.log("Current cart items children:", cartItems.children.length);

  updateCartTotal();
  updateCartDisplay(); // Ensure this is called to update display
}

function updateCartDisplay() {
  var cartSummary = document.getElementsByClassName("cart-summary")[0];
  var cartItems = cartSummary.getElementsByClassName("cart-items")[0];
  var emptyCartMessage = document.getElementById("empty-cart");

  console.log("UpdateCartDisplay called");
  console.log("Cart Summary:", cartSummary);
  console.log("Cart Items:", cartItems);
  console.log("Cart Items children length:", cartItems.children.length);
  console.log("Empty Cart Message:", emptyCartMessage);

  if (cartItems.children.length === 0) {
    // Cart is empty
    console.log("Cart is empty - hiding cart summary");
    cartSummary.style.display = "none";
    if (emptyCartMessage) {
      emptyCartMessage.style.display = "block";
    }
  } else {
    // Cart has items
    console.log("Cart has items - showing cart summary");
    cartSummary.style.display = "block";
    if (emptyCartMessage) {
      emptyCartMessage.style.display = "none";
    }
  }
}

function updateCartTotal() {
  var cartItems = document
    .getElementsByClassName("cart-summary")[0]
    .getElementsByClassName("cart-items")[0];
  var cartRows = cartItems.getElementsByClassName("cart-row");
  var total = 0;

  for (var i = 0; i < cartRows.length; i++) {
    var priceElement = cartRows[i].getElementsByTagName("p")[0];
    var price = parseFloat(priceElement.innerText.match(/\$(\d+\.\d+)/)[1]);
    total += price;
  }

  // Update the order total in the cart summary
  var orderTotalElement = document.querySelector(".order-total span");
  if (orderTotalElement) {
    orderTotalElement.innerText = "$" + total.toFixed(2);
  }
}
/*
function addItemToCart(title, price) {
  var cartSummary = document.getElementsByClassName("cart-summary")[0];
  var cartItems = cartSummary.getElementsByClassName("cart-items")[0];

  // Check for duplicate items
  var cartItemNames = cartItems.getElementsByClassName("cart-item-title");
  for (var i = 0; i < cartItemNames.length; i++) {
    if (cartItemNames[i].innerText == title) {
      alert("This item is already added to the cart");
      return;
    }
  }

  // Create cart row without adding extra "cart-items" class
  var cartRow = document.createElement("div");
  cartRow.classList.add("cart-row");

  var cartRowContents = `
    <div class="cart-unit">
      <div class="cart-unit-left">
        <h3 class="cart-item-title">${title}</h3>
        <p cart-item-quantity><span>1x</span> @${price} $5.50</p>
      </div>
      <img
        class="btn-remove"
        src="./assets/images/icon-remove-item.svg"
        alt=""
      />
    </div>
    <hr />`;

  cartRow.innerHTML = cartRowContents;
  cartItems.append(cartRow);

  // Add event listener for remove button
  cartRow
    .getElementsByClassName("btn-remove")[0]
    .addEventListener("click", removeCartItem);

  updateCartTotal();
  updateCartDisplay(); // Ensure this is called to update display
}
/*
function addItemToCart(title, price) {
  var cartSummary = document.getElementsByClassName("cart-summary")[0];
  var cartItems = cartSummary.getElementsByClassName("cart-items")[0];
  var cartRow = document.createElement("div");
  cartRow.classList.add("cart-items");
  var cartItemNames = cartItems.getElementsByClassName("cart-item-title");
  for (var i = 0; i < cartItemNames.length; i++) {
    if (cartItemNames[i].innerText == title) {
      alert("This item is already added to the cart");
      return;
    }
  }
  var cartRowContents = `<div class="cart-row">
          <div class="cart-unit">
            <div class="cart-unit-left">
              <h3 class="cart-item-title">${title}</h3>
              <p cart-item-quantity><span>1x</span> @${price} $5.50</p>
            </div>
            <img
              class="btn-remove"
              src="./assets/images/icon-remove-item.svg"
              alt=""
            />
          </div>
          <hr />
          </div>`;

  cartRow.innerHTML = cartRowContents;
  cartItems.append(cartRow);
  cartRow
    .getElementsByClassName("btn-remove")[0]
    .addEventListener("click", removeCartItem);
  cartRow
    .getElementsByClassName("cart-quantity-input")[0]
    .addEventListener("change", quantityChanged);
  updateCartTotal();
  updateCartDisplay();
}
*/
