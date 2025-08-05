// JavaScript للتنقل المتجاوب (Hamburger Menu)
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// رسالة تأكيد الحجز
document.getElementById("booking-form") ? .addEventListener("submit", function(e) {
    e.preventDefault();
    alert("تم تأكيد حجز موعدك! سيتواصل معك الفريق قريبًا.");
    this.reset();
});