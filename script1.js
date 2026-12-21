
const featuredContainer = document.getElementById("featuredMaps");
const archiveContainer = document.getElementById("allMaps");

function createMapCard(map) {
    const card = document.createElement("article");
    card.className = "map-card";

    const image = document.createElement("div");
    image.className = "map-image";
    image.textContent = map.symbol || "♛";

    const info = document.createElement("div");
    info.className = "map-info";

    const title = document.createElement("h3");
    title.textContent = map.name;

    const description = document.createElement("p");
    description.textContent = map.description;

    const link = document.createElement("a");
    link.className = "map-link";
    link.href = map.link;
    link.textContent = "Enter Map →";

    if (map.featured) {
        const label = document.createElement("span");
        label.className = "featured-label";
        label.textContent = "♛ Featured Map";
        info.appendChild(label);
    }

    info.append(title, description, link);
    card.append(image, info);

    return card;
}

function renderMaps() {
    const featuredMaps = MAP_LIST.filter(map => map.featured);

    featuredMaps.forEach(map => {
        featuredContainer.appendChild(createMapCard(map));
    });

    MAP_LIST.forEach(map => {
        archiveContainer.appendChild(createMapCard(map));
    });

    document.getElementById("mapCount").textContent =
        MAP_LIST.length;

    document.getElementById("featuredCount").textContent =
        featuredMaps.length;
}

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("menuOverlay");

function closeMenu() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
}

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
});

overlay.addEventListener("click", closeMenu);

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", closeMenu);
});

renderMaps();
