// Show or hide the menu on small screens
function toggleMenu() {
  const menu = document.getElementById("menu");
  if (menu.style.display == "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
}

// Rooms page: show only the rooms that fit the number of guests
// (the numbers are 1 digit, so comparing them works)
function filterRooms() {
  const minimum = document.getElementById("guestFilter").value;
  const rooms = document.getElementsByClassName("room");
  for (let i = 0; i < rooms.length; i++) {
    const guests = rooms[i].getAttribute("guests");
    if (guests >= minimum) {
      rooms[i].style.display = "block";
    } else {
      rooms[i].style.display = "none";
    }
  }
}

// Booking page: show the total price
function showTotal() {
  const nights = document.getElementById("nights").value;
  const price = document.getElementById("room").value;
  if (nights > 0) {
    document.getElementById("total").innerHTML = "Total: $" + nights * price + " for " + nights + " night(s)";
  } else {
    document.getElementById("total").innerHTML = "Please type 1 or more nights.";
  }
}

// Booking page: check the form and show a thank you message
function bookRoom() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const nights = document.getElementById("nights").value;
  const message = document.getElementById("message");
  if (name == "" || email == "") {
    message.innerHTML = "Please type your name and email.";
  } else if (nights < 1) {
    message.innerHTML = "Please type 1 or more nights.";
  } else {
    message.innerHTML = "Thank you, " + name + ". Your sample booking is done. No real booking was made.";
  }
}

// Gallery page: open and close the big photo
function showPhoto(photo) {
  const big = document.getElementById("bigPhoto");
  big.src = photo.src;
  big.style.display = "block";
}

function closePhoto() {
  document.getElementById("bigPhoto").style.display = "none";
}

// Reviews page: add a new review to the list
let totalReviews = 2;

function addReview() {
  const name = document.getElementById("reviewName").value;
  const stars = document.getElementById("reviewStars").value;
  const text = document.getElementById("reviewText").value;
  const message = document.getElementById("reviewMessage");
  if (name == "" || text == "") {
    message.innerHTML = "Please type your name and review.";
    return;
  }
  document.getElementById("reviewList").innerHTML += "<div class='review'><p>" + stars + " stars</p><p>" + text + "</p><p>" + name + "</p></div>";
  totalReviews = totalReviews + 1;
  document.getElementById("average").innerHTML = "Sample average rating: 4.5 stars. Number of reviews: " + totalReviews;
  message.innerHTML = "Thank you for your review!";
  document.getElementById("reviewName").value = "";
  document.getElementById("reviewText").value = "";
}

// Contact page
function sendMessage() {
  document.getElementById("contactMessage").innerHTML = "Thank you. Your message was received (demo only).";
}

// Profile page
function logIn() {
  const name = document.getElementById("loginName").value;
  if (name == "") {
    document.getElementById("loginMessage").innerHTML = "Please type your name.";
  } else {
    document.getElementById("loginMessage").innerHTML = "Welcome, " + name + "! You have no bookings yet.";
  }
}
