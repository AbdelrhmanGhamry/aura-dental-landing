let linksAndBtn = document.querySelector('.navbar .container .linksAndBtn')
let displayBtn = document.querySelector('.navbar .container  .displayBtn');
displayBtn.addEventListener('click' , ()=>{
    linksAndBtn.classList.toggle('active');
})

let bookingForm = document.querySelector('.booking form ');
let nameInput = document.querySelector('#nameLabel');
let phoneInput = document.querySelector('#phoneLabel');
let serviceSelect = document.querySelector('#serviceLable');
let noteTextarea = document.querySelector('#noteLabel');


bookingForm.addEventListener('submit', (e) => { 
    e.preventDefault();
    let bookings = JSON.parse(localStorage.getItem('bookingData')) || [];
    let newBooking = {
        id: Date.now(),
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        service: serviceSelect.value,
        note: noteTextarea.value.trim()
    };
    bookings.push(newBooking);
    localStorage.setItem('bookingData', JSON.stringify(bookings));

    bookingForm.reset();
alert('تم تسجيل حجزك بنجاح! سنتواصل معك لتأكيد الموعد.');
})

