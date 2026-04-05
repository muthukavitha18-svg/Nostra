
// Announcement Bar close
function closeAnnouncement() {
  var bar = document.getElementById("announcementBar").style.display = "none";
}

//toggle menu
function toggleMenu() {
  var navLinks = document.getElementById("navLinks");
  var hamburger = document.getElementById("hamburger");

  navLinks.classList.toggle("open");
  hamburger.classList.toggle("open")
}

   //WISHLIST TOGGLE
function toggleWish(btn) {
  btn.classList.toggle("active");

  var icon = btn.querySelector("i");
  if (btn.classList.contains("active")) {
    icon.classList.remove("fa-regular");
    icon.classList.add("fa-solid");
    showToast("❤️ Added to Wishlist!");
  } else {
    icon.classList.remove("fa-solid");
    icon.classList.add("fa-regular");
    showToast("💔 Removed from Wishlist");
  }
}

//8. FILTER PRODUCTS (Collections Page)

function filterProducts(category, clickedBtn) {
  // Update active button
  var allBtns = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < allBtns.length; i++) {
    allBtns[i].classList.remove("active");
  }
  clickedBtn.classList.add("active");

  // Clear search input
  var searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.value = "";

  // Show / hide cards
  var cards = document.querySelectorAll(".product-card");
  var visibleCount = 0;

  for (var j = 0; j < cards.length; j++) {
    var cardCategory = cards[j].getAttribute("data-category");

    if (category === "all" || cardCategory === category) {
      cards[j].style.display = "block";
      visibleCount++;
    } else {
      cards[j].style.display = "none";
    }
  }

  // No results
  var noResults = document.getElementById("noResults");
  if (noResults) {
    if (visibleCount === 0) {
      noResults.style.display = "block";
    } else {
      noResults.style.display = "none";
    }
  }
}
//SEARCH PRODUCTS (Collections Page)
  
function searchProducts() {
  var input = document.getElementById("searchInput");
  var searchValue = input.value.toLowerCase();

  var cards = document.querySelectorAll(".product-card");
  var visibleCount = 0;

  for (var i = 0; i < cards.length; i++) {
    var productName = cards[i].getAttribute("data-name");

    if (productName.indexOf(searchValue) !== -1) {
      cards[i].style.display = "block";
      visibleCount++;
    } else {
      cards[i].style.display = "none";
    }
  }

  // Show no results message
  var noResults = document.getElementById("noResults");
  if (noResults) {
    if (visibleCount === 0) {
      noResults.style.display = "block";
    } else {
      noResults.style.display = "none";
    }
  }
}
