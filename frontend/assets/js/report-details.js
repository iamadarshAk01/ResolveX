document.addEventListener("DOMContentLoaded", () => {

    const downloadBtn = document.querySelector(".download");
    const printBtn = document.querySelector(".print");

    downloadBtn.addEventListener("click", () => {
        alert("PDF download will be available after backend integration.");
    });

    printBtn.addEventListener("click", () => {
        window.print();
    });

});