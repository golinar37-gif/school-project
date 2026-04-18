window.onload = function () {

    function startSlider(className) {
        let slides = document.querySelectorAll(className + " .slide");
        let index = 0;

        if (slides.length === 0) return;

        setInterval(() => {

            slides[index].classList.remove("active");

            index = (index + 1) % slides.length;

            slides[index].classList.add("active");

        }, 3000);
    }

    // تشغيل كل السلايدرات
    startSlider(".building-slider");
    startSlider(".admin-slider");
    startSlider(".library-slider");
    startSlider(".science-slider");
    startSlider(".computer-slider");
    startSlider(".class-slider");

};