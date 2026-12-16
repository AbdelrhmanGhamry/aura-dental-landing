if (localStorage.getItem("isAuraLoggedIn") !== "true") {
  window.location.href = "login.html";
}

let bookingsGrid = document.querySelector("#bookingsGrid");
let logoutBtn = document.querySelector("#logoutBtn");
const serviceNames = {
  implant: "زراعة الأسنان الفورية",
  braces: "تقويم الأسنان الشفاف",
  whitening: "تبييض الأسنان بالليزر",
};

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("isAuraLoggedIn");
  window.location.href = "login.html";
});

function renderBookings() {
  let bookings = JSON.parse(localStorage.getItem("bookingData")) || [];

  bookingsGrid.innerHTML = "";

  if (bookings.length === 0) {
    bookingsGrid.innerHTML = "<p>لا توجد حجوزات واردة حالياً.</p>";
    return;
  }

  bookings.forEach((booking) => {
    bookingsGrid.innerHTML += `
            <div class="bookingCard">
                <span class="service-badge">${serviceNames[booking.service] || booking.service}</span>
                <h3>${booking.name}</h3>
                <p><i class="fa-solid fa-phone"></i> ${booking.phone}</p>
                <p><i class="fa-solid fa-note-sticky"></i> ${booking.note || "لا توجد ملاحظات"}</p>
                <button class="delBtn" onclick="deleteBooking(${booking.id})">
                    <i class="fa-solid fa-trash"></i> حذف الحجز
                </button>
            </div>
        `;
  });
}

function deleteBooking(id) {
  let bookings = JSON.parse(localStorage.getItem("bookingData")) || [];
  bookings = bookings.filter((item) => item.id !== id);
  localStorage.setItem("bookingData", JSON.stringify(bookings));
  renderBookings();
}
renderBookings();
