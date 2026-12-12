const sectionHeaders = document.getElementsByClassName("collapse");

for (const sectionHeader of sectionHeaders) {
  sectionHeader.addEventListener("click", () => {
    sectionHeader.classList.toggle("active");
    const content = sectionHeader.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  });
}
