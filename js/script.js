// Copy right year

document.getElementById("year").textContent = new Date().getFullYear()




window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");

    setTimeout(function () {
        preloader.classList.add("hide");

        setTimeout(function () {
            preloader.remove();
        }, 700);

    }, 3000);
});