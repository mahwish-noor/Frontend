const parent = document.getElementById("parent");

parent.addEventListener("click", (e) => {
    const child = e.target;

    if (child.tagName !== "BUTTON") return;

    document.body.style.backgroundColor = child.id;

    document.querySelectorAll(".btn").forEach((btn) => {
        btn.classList.remove("active");
    });

    child.classList.add("active");
});