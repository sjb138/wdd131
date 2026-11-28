const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  {
    templeName: "Alabang Philippines",
    location: "Muntinlupa City, Philippines",
    dedicated: "2026, January, 18",
    area: 35998,
    imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/alabang-philippines-temple/alabang-philippines-temple-65306-main.jpg"
  },
  {
    templeName: "Hong Kong China",
    location: "Kowloon, Hong Kong, China",
    dedicated: "1996, May, 26",
    area: 21744,
    imageUrl: "https://newsroom.churchofjesuschrist.org/media/960x540/hongkong_large.jpg"
  },
  {
    templeName: "Bengaluru India",
    location: "Bengaluru, India",
    dedicated: "Not yet dedicated",
    area: 38670,
    imageUrl: "https://news-in.churchofjesuschrist.org/media/960x720/Bengaluru-Temple-exterior-rendering.jpg"
  }
];

const templeGrid = document.querySelector("#temple-grid");
const navigation = document.querySelector(".primary-navigation");
const menuButton = document.querySelector(".menu-toggle");
const menuIcon = document.querySelector(".menu-icon");

function getDedicatedYear(temple) {
  return Number(temple.dedicated.split(",")[0]);
}

function displayTemples(templeList) {
  templeGrid.replaceChildren();

  templeList.forEach((temple) => {
    const card = document.createElement("figure");
    const image = document.createElement("img");
    image.src = temple.imageUrl;
    image.alt = temple.templeName;
    image.loading = "lazy";
    image.width = 400;
    image.height = 250;

    const caption = document.createElement("figcaption");
    const name = document.createElement("strong");
    name.textContent = temple.templeName;
    const location = document.createElement("span");
    location.textContent = temple.location;
    const details = document.createElement("p");
    details.className = "temple-details";
    details.textContent = `Dedicated: ${temple.dedicated} | Area: ${temple.area.toLocaleString()} sq ft`;

    caption.append(name, location, details);
    card.append(image, caption);
    templeGrid.append(card);
  });
}

function filterTemples(filter) {
  let filteredTemples = temples;

  if (filter === "old") {
    filteredTemples = temples.filter((temple) => getDedicatedYear(temple) < 1900);
  } else if (filter === "new") {
    filteredTemples = temples.filter((temple) => getDedicatedYear(temple) > 2000);
  } else if (filter === "large") {
    filteredTemples = temples.filter((temple) => temple.area > 90000);
  } else if (filter === "small") {
    filteredTemples = temples.filter((temple) => temple.area < 10000);
  }

  displayTemples(filteredTemples);
}

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-filter]");
  if (!link) return;
  event.preventDefault();

  navigation.querySelectorAll("a").forEach((item) => {
    item.classList.remove("active");
    item.removeAttribute("aria-current");
  });
  link.classList.add("active");
  link.setAttribute("aria-current", "page");
  filterTemples(link.dataset.filter);

  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  menuIcon.textContent = "☰";
});

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
  navigation.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  menuIcon.textContent = isOpen ? "×" : "☰";
});

window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 700px)").matches) {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    menuIcon.textContent = "☰";
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;
displayTemples(temples);

