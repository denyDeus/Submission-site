// Toggle between the two photographs supplied for this submission.
const photos = [
  { src: "assets/denis-photo-1.jpg", alt: "Denis Deus Luanda standing outdoors in a blue shirt and tie" },
  { src: "assets/denis-photo-2.jpg", alt: "Portrait of Denis Deus Luanda wearing a white shirt" }
];

let currentPhoto = 0;
const profilePhoto = document.getElementById("profilePhoto");

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  profilePhoto.src = photos[currentPhoto].src;
  profilePhoto.alt = photos[currentPhoto].alt;
}

document.getElementById("nextPhoto").addEventListener("click", () => {
  showPhoto(currentPhoto + 1);
});

document.getElementById("previousPhoto").addEventListener("click", () => {
  showPhoto(currentPhoto - 1);
});
