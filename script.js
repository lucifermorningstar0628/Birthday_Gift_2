const scrollButton = document.getElementById("scrollToPhotos");
const photoSection = document.getElementById("photos");
const birthdayMessage = document.getElementById("birthdayMessage");
const collage = document.getElementById("collage");

if (collage) {
  const imageCount = Number.parseInt(collage.dataset.imageCount ?? "0", 10);
  const imageFolder = collage.dataset.imageFolder ?? "img";
  const imageExtension = collage.dataset.imageExtension ?? "jpg";
  const safeImageCount = Number.isNaN(imageCount) || imageCount < 0 ? 0 : imageCount;

  const photoCards = Array.from({ length: safeImageCount }, (_, index) => {
    const imageNumber = index + 1;
    return `
      <figure class="photo">
        <img src="${imageFolder}/${imageNumber}.${imageExtension}" alt="Image${imageNumber}">
      </figure>
    `;
  }).join("");

  collage.innerHTML = photoCards;
}

if (scrollButton && photoSection) {
  scrollButton.addEventListener("click", () => {
    photoSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
}

if (birthdayMessage) {
  const fullText = birthdayMessage.textContent.replace(/\s+/g, " ").trim();
  const typingSpeed = 52;
  let index = 0;

  birthdayMessage.textContent = "";

  const typeOnce = () => {
    birthdayMessage.textContent = fullText.slice(0, index + 1);
    index += 1;

    if (index < fullText.length) {
      setTimeout(typeOnce, typingSpeed);
      return;
    }

    birthdayMessage.classList.add("typing-done");
  };

  typeOnce();
}
