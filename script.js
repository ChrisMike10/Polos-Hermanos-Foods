if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", ready);
} else {
  ready();
}

// 1) Define handler first
function confirmOrderClicked() {
  populateCartModal();
  document.querySelector(".cart-modal").style.display = "block";
}

// 2) Optionally provide a small setup function
function confirmOrder() {
  var confirmButton = document.querySelector(".btn-confirm");
  if (confirmButton) {
    confirmButton.addEventListener("click", confirmOrderClicked);
  }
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

  confirmOrder();
  updateCartDisplay();
}
// What displays in the cart when an add to cart button is clicked
function addToCartClicked(event) {
  var button = event.target;
  var shopItem = button.closest(".cart-item-unit");
  var title = shopItem.getElementsByClassName("shop-item-title")[0].innerText;
  var price = shopItem.getElementsByClassName("shop-item-price")[0].innerText;

  // Replace the original button with quantity selector (Hide original Add to Cart button)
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

  // Immediately add one item to cart on the first click
  updateCartForThisItem();

  // Function to update quantity display
  function updateCartForThisItem() {
    // Logic to update the cart for this specific item
    var cartItems = document.getElementsByClassName("cart-items")[0];

    // Remove existing items of this title from the cart
    var existingCartItems = cartItems.getElementsByClassName("cart-item-title");
    for (var i = existingCartItems.length - 1; i >= 0; i--) {
      if (existingCartItems[i].innerText === title) {
        existingCartItems[i].closest(".cart-row").remove();
      }
    }

    // If quantity is null or less than 1, do not add to cart
    if (quantity < 1) {
      updateCartTotal();
      updateCartDisplay();
      return;
    }

    // Now add the specified quantity of items
    for (let i = 0; i < quantity; i++) {
      addItemToCart(title, price);
    }
    updateCartTotal();
    updateCartDisplay();
  }

  incrementBtn.addEventListener("click", () => {
    quantity++;
    quantityDisplay.textContent = quantity;
    updateCartForThisItem(); // Update cart for this item (auto-finalize)
  });

  decrementBtn.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      quantityDisplay.textContent = quantity;
      updateCartForThisItem(); // Update cart for this item (auto-finalize)
    } else {
      // Remove quantity selector and show original button
      quantity = 0;
      quantitySelector.remove();
      button.style.display = "block";
      updateCartForThisItem(); // remove item from cart
    }
  });
}

function addItemToCart(title, price) {
  var cartSummary = document.getElementsByClassName("cart-summary")[0];
  var cartItems = cartSummary.getElementsByClassName("cart-items")[0];

  // Check for duplicate items
  var existingRows = cartItems.getElementsByClassName("cart-item-title");
  for (var i = 0; i < existingRows.length; i++) {
    if (existingRows[i].innerText === title) {
      //  Update quantity instead of adding duplicate
      var quantityElement = existingRows[i]
        .closest(".cart-row")
        .querySelector(".cart-item-quantity span");

      var currentQuantity = parseInt(
        quantityElement.innerText.replace("x", "")
      );
      quantityElement.innerText = currentQuantity + 1 + "x";
      updateCartTotal();
      updateCartDisplay();
      updateCartItemNumber();
      return;
    }
  }
  // Create cart row if not duplicate
  var cartRow = document.createElement("div");
  cartRow.classList.add("cart-row");

  var cartRowContents = `
    <div class="cart-unit">
      <div class="cart-unit-left">
        <h3 class="cart-item-title">${title}</h3>
        <p class="cart-item-quantity"><span>1x</span> @ ${price}</p>
        <p class="cart-item-subtotal">$0.00</p>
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
  updateRowSubtotal(cartRow);

  // Add event listener for remove button
  cartRow
    .getElementsByClassName("btn-remove")[0]
    .addEventListener("click", removeCartItem);

  updateCartTotal();
  updateCartDisplay();
}

function updateRowSubtotal(cartRow) {
  var priceText = cartRow.querySelector(".cart-item-quantity").innerText;
  var price = parseFloat(priceText.match(/\$(\d+\.\d+)/)[1]);

  var quantityText = cartRow.querySelector(
    ".cart-item-quantity span"
  ).innerText;
  var quantity = parseInt(quantityText.replace("x", ""));

  // Multiply current quantity by price of each product
  var subtotal = price * quantity;

  cartRow.querySelector(".cart-item-subtotal").innerText =
    "$" + subtotal.toFixed(2);

  return subtotal;
}
function removeCartItem(event) {
  var buttonClicked = event.target;

  // Find the cart row BEFORE removing it
  var cartRow = buttonClicked.closest(".cart-row");

  // Get the title before deletion
  var title = cartRow.querySelector(".cart-item-title").innerText;

  // Now remove the row
  cartRow.remove();

  // Update cart totals & UI
  updateCartTotal();
  updateCartDisplay();
  updateCartItemNumber();
  // Restore matching product button
  restoreProductButton(title);
}

function restoreProductButton(title) {
  // Find the product card with matching title
  var shopItems = document.querySelectorAll(".cart-item-unit");

  shopItems.forEach((item) => {
    var itemTitle = item.querySelector(".shop-item-title").innerText;

    if (itemTitle === title) {
      // Find the button and quantity selector
      var addtoCartBtn = item.querySelector(".cart-btn");
      var quantitySelector = item.querySelector(".cart-quantity");

      // Remove quantity selector
      if (quantitySelector) quantitySelector.remove();

      // Show add-to-cart button again
      if (addtoCartBtn) addtoCartBtn.style.display = "block";
    }
  });
}

function updateCartItemNumber() {
  var cartItems = document.querySelector(".cart-items");
  var itemCount = cartItems.getElementsByClassName("cart-row").length;

  var cartItemNumbers = document.querySelectorAll(".cart-item-number");
  cartItemNumbers.forEach((element) => {
    element.innerText = `(${itemCount})`;
  });
}

var removeButtons = document.getElementsByClassName("btn-remove");
for (var i = 0; i < removeButtons.length; i++) {
  removeButtons[i].addEventListener("click", removeCartItem);
  updateCartDisplay();
  updateCartTotal();
}

function updateCartDisplay() {
  var cartSummary = document.getElementsByClassName("cart-summary")[0];
  var cartItems = cartSummary.getElementsByClassName("cart-items")[0];
  var emptyCartMessage = document.getElementById("empty-cart");

  if (cartItems.children.length === 0) {
    // Cart is empty
    cartSummary.style.display = "none";
    if (emptyCartMessage) {
      emptyCartMessage.style.display = "block";
    }
  } else {
    // Cart has items
    cartSummary.style.display = "block";
    if (emptyCartMessage) {
      emptyCartMessage.style.display = "none";
    }
  }
  updateCartItemNumber();
}

function updateCartTotal() {
  var cartRows = document.querySelectorAll(".cart-row");
  var total = 0;

  cartRows.forEach((row) => {
    total += updateRowSubtotal(row);
  });

  // Update the order total in the cart summary
  var orderTotalElement = document.querySelector(".order-total span");
  if (orderTotalElement) {
    orderTotalElement.innerText = "$" + total.toFixed(2);
  }
}

document.getElementById("cart-modal-btn").addEventListener("click", () => {
  document.querySelector(".cart-modal").style.display = "none";

  // reset cart
  document.querySelector(".cart-items").innerHTML = "";
  updateCartTotal();
  updateCartDisplay();

  // reset ALL product buttons to initial state
  resetAllProductButtons();
});

// Function to get the correct thumbnail for each cart item
function getThumbnailForTitle(title) {
  // Look through product list for matching title
  var shopItems = document.querySelectorAll(".cart-item-unit");

  for (let item of shopItems) {
    let itemTitle = item.querySelector(".shop-item-title").innerText;

    if (itemTitle === title) {
      // Get the product's main thumbnail
      return item.querySelector(".item-unit img").src;
    }
  }

  return ""; // fallback if not found
}

function populateCartModal() {
  var cartRows = document.querySelectorAll(".cart-row");
  var modalItemsContainer = document.getElementById("cart-modal-items");

  modalItemsContainer.innerHTML = ""; // Clear old modal contents

  cartRows.forEach((row) => {
    var title = row.querySelector(".cart-item-title").innerText;
    var quantity = row.querySelector(".cart-item-quantity span").innerText;
    var priceText = row.querySelector(".cart-item-quantity").innerText;
    var subtotal = row.querySelector(".cart-item-subtotal").innerText;

    var thumbnail = getThumbnailForTitle(title);

    var modalRow = `
      <div class="cart-modal-content">
        <div class="cart-modal-item">
          <img src="${thumbnail}" alt="${title}" />
          <div class="cart-modal-units">
            <h3>${title}</h3>
            <p><span>${quantity}</span> @ ${priceText.split("@")[1]}</p>
          </div>
        </div>
        <h4>${subtotal}</h4>
      </div>
      <hr />
    `;

    modalItemsContainer.innerHTML += modalRow;
  });

  // Update total in modal
  var total = document.querySelector(".order-total span").innerText;
  document.getElementById("cart-modal-total").innerText = total;
}
function resetAllProductButtons() {
  var shopItems = document.querySelectorAll(".cart-item-unit");

  shopItems.forEach((item) => {
    var addBtn = item.querySelector(".cart-btn");
    var qty = item.querySelector(".cart-quantity");

    if (qty) qty.remove(); // remove quantity selector
    if (addBtn) addBtn.style.display = "block"; // show add to cart
  });
}

document.addEventListener("click", function (event) {
  const modal = document.querySelector(".cart-modal");

  // If modal is not visible, do nothing
  if (!modal || modal.style.display !== "block") return;

  // Check if click is outside the modal
  if (!modal.contains(event.target)) {
    modal.style.display = "none";
  }
});

document
  .querySelector(".btn-confirm")
  .addEventListener("click", function (event) {
    event.stopPropagation();
  });

document
  .querySelector(".cart-modal")
  .addEventListener("click", function (event) {
    event.stopPropagation();
  });
