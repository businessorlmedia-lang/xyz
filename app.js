const state = {
  dishes: [],
  restaurants: [],
  selectedDish: null,
  selectedRestaurant: null,
  filters: {
    category: "",
    foodType: "",
    budget: "",
    search: ""
  }
};

const placeMeta = {
  Srinagar: {
    title: "Srinagar Restaurants",
    description:
      "The widest selection of Wazwan dining, from old institutions on Residency Road to busy city favorites near Lal Chowk and Dal Lake.",
    short: "Heritage dining rooms, city classics, and the deepest Wazwan bench."
  },
  Gulmarg: {
    title: "Gulmarg Restaurants",
    description:
      "Mountain-facing dining options for travelers who want Kashmiri food in a scenic, resort-style setting after the slopes and gondola rides.",
    short: "Scenic resort dining with mountain views and comforting Kashmiri plates."
  },
  Pahalgam: {
    title: "Pahalgam Restaurants",
    description:
      "Smaller in number than Srinagar, but useful for travelers staying near the main market and wanting warming Kashmiri meals after a day outdoors.",
    short: "Main market stops for hearty curries after a day in the valley."
  },
  Sonamarg: {
    title: "Sonamarg Restaurants",
    description:
      "Useful stops for travelers passing through Sonamarg who still want access to regional flavors and a proper meal near the mountains.",
    short: "Traveler-friendly restaurants near glacier routes and alpine viewpoints."
  }
};

const dishResearchSummaries = {
  "Rogan Josh":
    "Rogan Josh is a classic Kashmiri lamb dish known for tender meat in a deeply aromatic red gravy built with fennel, dry ginger, and Kashmiri spices.",
  Gushtaba:
    "Gushtaba is the grand finale of a Wazwan, made from finely pounded mutton meatballs simmered in a creamy yogurt gravy with a soft, velvety texture.",
  Rista:
    "Rista features hand-shaped meatballs cooked in a fiery red Kashmiri gravy and is one of the most iconic ceremonial dishes in Wazwan.",
  "Tabak Maaz":
    "Tabak Maaz is made from lamb ribs that are simmered until tender, then fried for a rich, crisp finish that often opens a traditional feast.",
  "Methi Maaz":
    "Methi Maaz is a traditional tripe dish flavored with spices and fenugreek, valued for its deep savory taste and old-school Wazwan character.",
  "Waza Kokur":
    "Waza Kokur is a Kashmiri whole-chicken preparation cooked in the style of the waza, bringing a festive chicken course into the largely meat-heavy spread.",
  "Dani Phol":
    "Dani Phol is a mutton drumstick dish prized for its rich cut of meat and its place among the more traditional courses of Wazwan.",
  "Daniwal Korma":
    "Daniwal Korma is a coriander-finished mutton curry with yogurt, spices, and onion puree, offering a fragrant and balanced break from hotter gravies.",
  "Waza Palak":
    "Waza Palak is a spinach-based Wazwan preparation that brings a greener, lighter note to the feast without leaving the traditional Kashmiri flavor profile.",
  "Waza Haak":
    "Waza Haak highlights Kashmiri collard greens cooked simply and skillfully, adding an earthy vegetal dish to the Wazwan table.",
  "Wazwaan Mushroom":
    "Wazwaan Mushroom is a mushroom-based Wazwan preparation, appreciated as a rarer vegetarian-style course with earthy flavor and softer texture.",
  "Aab Gosh":
    "Aab Gosh is a Kashmiri lamb curry cooked in a milk-based gravy, known for its gentle richness, cardamom warmth, and softer seasoning.",
  "Marchwangan Korma":
    "Marchwangan Korma is an intensely spiced Wazwan korma, recognized for a bold browned-onion sauce and a noticeably hotter flavor profile.",
  Kabab:
    "Kabab in Wazwan uses minced meat roasted on skewers over hot coals, adding smoky flavor and a familiar starter-like course to the feast.",
  Yakhin:
    "Yakhin is a curd-based Kashmiri gravy, most closely associated with meat dishes like gushtaba and valued for its mild, aromatic character.",
  "Ruwangan Chaman":
    "Ruwangan Chaman is a paneer dish in tomato-based gravy that adds color, contrast, and a recognizable vegetarian option to the Wazwan lineup.",
  "Dum Aelve":
    "Dum Aelve is a Kashmiri potato preparation cooked in yogurt gravy, offering a milder and comforting vegetarian counterpoint within the feast.",
  "Gande Tsitin":
    "Gande Tsitin is an onion chutney mixed with chilies, yogurt, salt, and spices, used to sharpen and refresh heavier bites of Wazwan.",
  "Muji Chetin":
    "Muji Chetin is a radish-and-walnut chutney that brings crunch, pungency, and freshness alongside the richer gravies of Kashmiri cuisine."
};

const tips = [
  {
    number: "01",
    title: "Book in Advance",
    description:
      "A full Wazwan is often prepared overnight, so call ahead if you want the ceremonial feast experience rather than a standard menu order."
  },
  {
    number: "02",
    title: "Come Hungry, Come Many",
    description:
      "Wazwan is best enjoyed in a group. The shared trami experience makes the meal feel cultural, social, and complete."
  },
  {
    number: "03",
    title: "Start with the Classics",
    description:
      "If you are new to Kashmiri food, begin with Rogan Josh, Gushtaba, Rista, and Tabak Maaz before branching into rarer specialties."
  },
  {
    number: "04",
    title: "Respect the Finale",
    description:
      "Dishes like Gushtaba are traditionally served at the end of a Wazwan, so knowing the order makes the experience far more immersive."
  },
  {
    number: "05",
    title: "Ask About Authenticity",
    description:
      "Some restaurants are polished for tourists, while others preserve older cooking styles. Use the authenticity notes in the app."
  },
  {
    number: "06",
    title: "Pair Food with the Place",
    description:
      "A Dal Lake setting, an old city dining hall, and a heritage restaurant each create a very different mood around the same dish."
  }
];

const qs = (selector) => document.querySelector(selector);

async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}`);
  }
  return response.json();
}

function normalizeData() {
  state.dishes = state.dishes.map((dish) => ({
    ...dish,
    budgetText: dish.priceRange.toLowerCase()
  }));
}

function renderHome() {
  const dishRoot = qs("[data-home-dishes]");
  const restaurantRoot = qs("[data-home-restaurants]");
  const tipsRoot = qs("[data-home-tips]");

  if (dishRoot) {
    const featuredDishes = state.dishes.filter(
      (dish) => dish.category === "Wazwan" || dish.name === "Gushtaba"
    );

    dishRoot.innerHTML = featuredDishes
      .map(
        (dish) => `
          <article class="wazwan-dish-card" data-open-dish="${dish.slug}" tabindex="0">
            <img src="${dish.image}" alt="${dish.name}">
            <div class="card-body">
              <p class="wazwan-tag">${dish.category}</p>
              <h3 class="card-title">${dish.name}</h3>
              <p class="card-copy">${dish.description}</p>
              <span class="inline-badge">${dish.foodType} - ${dish.spiceLevel}</span>
              <div style="margin-top: 1.25rem;">
                <span class="minor-link">Tap for dish details -&gt;</span>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    dishRoot.addEventListener("click", onDishClick);
    dishRoot.addEventListener("keydown", onDishKeyDown);
  }

  if (restaurantRoot) {
    const featuredRestaurants = state.restaurants.slice(0, 6);
    restaurantRoot.innerHTML = featuredRestaurants
      .map(
        (restaurant) => `
          <article class="wazwan-restaurant-card">
            <div>
              <div class="restaurant-heading">
                <div class="ww-badge">WW</div>
                <div>
                  <h3><a href="#" class="homepage-restaurant-link" data-open-restaurant="${restaurant.slug}">${restaurant.name}</a></h3>
                  <p class="restaurant-submeta" style="margin-top: 0.3rem;">Location: ${restaurant.location}</p>
                </div>
              </div>
              <p class="restaurant-copy">${restaurant.description}</p>
              <div class="tag-row">
                ${restaurant.linkedDishes
                  .map((dish) => `<span class="inline-badge">${dish}</span>`)
                  .join("")}
              </div>
              <div style="margin-top: 1.5rem;">
                <a href="#" class="minor-link" data-open-restaurant="${restaurant.slug}">View restaurant details -&gt;</a>
              </div>
            </div>
            <div class="right-meta">
              <div class="meta-line">Rating: ${restaurant.rating} / 5</div>
              <div class="meta-line">Price: <strong>${restaurant.priceLevel}</strong></div>
              <div class="inline-badge" style="background: var(--crimson); color: #fff; border-color: transparent;">
                ${restaurant.authentic ? "Authentic Pick" : "Dining Spot"}
              </div>
              <div style="margin-top: 1.25rem;">
                <a href="#" class="wazwan-btn-primary" data-open-restaurant="${restaurant.slug}">Open Details</a>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    restaurantRoot.addEventListener("click", onRestaurantClick);
  }

  if (tipsRoot) {
    tipsRoot.innerHTML = tips
      .map(
        (tip) => `
          <article class="wazwan-tip-card">
            <div class="tip-number">${tip.number}</div>
            <h3 class="tip-title">${tip.title}</h3>
            <p class="tip-copy">${tip.description}</p>
          </article>
        `
      )
      .join("");
  }
}

function renderDishesPage() {
  const root = qs("[data-dishes-grid]");
  if (!root) return;

  const filtered = state.dishes.filter((dish) => {
    const search = state.filters.search.trim().toLowerCase();
    const categoryOk = !state.filters.category || dish.category === state.filters.category;
    const foodTypeOk = !state.filters.foodType || dish.foodType === state.filters.foodType;
    const budgetOk = !state.filters.budget || dish.budgetText.includes(state.filters.budget.toLowerCase());
    const searchOk =
      !search ||
      `${dish.name} ${dish.description} ${dish.summary} ${dish.category}`
        .toLowerCase()
        .includes(search);
    return categoryOk && foodTypeOk && budgetOk && searchOk;
  });

  root.innerHTML = filtered.length
    ? filtered
        .map(
          (dish) => `
            <article class="wazwan-dish-card">
              <img src="${dish.image}" alt="${dish.name}" style="height: 14rem;">
              <div class="card-body">
                <p class="wazwan-tag">${dish.category}</p>
                <h3 class="card-title">${dish.name}</h3>
                <p class="card-copy">${dish.description}</p>
                <div class="tag-row">
                  <span class="place-badge">${dish.foodType}</span>
                  <span class="place-badge">${dish.spiceLevel}</span>
                  <span class="place-badge">${dish.priceRange}</span>
                </div>
                <div style="margin-top: 1.5rem;">
                  <a href="#" class="wazwan-btn-primary" data-open-dish="${dish.slug}">View dish</a>
                </div>
              </div>
            </article>
          `
        )
        .join("")
    : `<p class="loading-copy">No dishes match the current filters.</p>`;

  root.onclick = onDishClick;
}

function renderRestaurantsPage() {
  const root = qs("[data-restaurant-sections]");
  if (!root) return;

  const placeOrder = ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"];
  root.innerHTML = placeOrder
    .map((place) => {
      const items = state.restaurants.filter((restaurant) => (restaurant.city || "Srinagar") === place);
      const meta = placeMeta[place];

      return `
        <section class="place-section" id="${place.toLowerCase()}">
          <div class="place-head">
            <div>
              <span class="place-eyebrow">${place}</span>
              <h2>${meta.title}</h2>
            </div>
            <p>${meta.description}</p>
          </div>
          <div class="restaurant-grid-luxury">
            ${
              items.length
                ? items
                    .map(
                      (restaurant) => `
                        <article class="restaurant-place-card">
                          <a href="#" data-open-restaurant="${restaurant.slug}">
                            <img class="restaurant-cover" src="${restaurant.image}" alt="${restaurant.name}">
                          </a>
                          <div class="restaurant-meta">
                            <span class="place-badge">${restaurant.authentic ? "Authentic Pick" : "Dining Spot"}</span>
                            <span class="place-badge">${restaurant.priceLevel}</span>
                          </div>
                          <h3><a href="#" data-open-restaurant="${restaurant.slug}">${restaurant.name}</a></h3>
                          <div class="restaurant-rating">${restaurant.rating} / 5</div>
                          <div class="restaurant-submeta">${restaurant.location}</div>
                          <div class="restaurant-submeta">Phone: ${restaurant.phoneNumber}</div>
                          <p class="restaurant-quote">${
                            restaurant.authentic
                              ? "A strong stop for travelers exploring regional Kashmiri food."
                              : "Tourist note available for this place."
                          }</p>
                          <p class="restaurant-desc">${restaurant.description}</p>
                          <ul class="restaurant-highlights">
                            <li>Known dishes: ${restaurant.linkedDishes.join(", ")}</li>
                            <li>Google Maps available for quick directions.</li>
                          </ul>
                          <div class="restaurant-actions">
                            <a href="#" class="wazwan-btn-primary" data-open-restaurant="${restaurant.slug}">View Details</a>
                            <a href="${restaurant.mapUrl}" target="_blank" rel="noreferrer" class="restaurant-map-link">Open in Google Maps</a>
                            <a href="tel:${restaurant.phoneNumber.replace(/[^\d+]/g, "")}" class="restaurant-map-link">Call Restaurant</a>
                          </div>
                        </article>
                      `
                    )
                    .join("")
                : `
                  <article class="restaurant-place-card">
                    <div class="restaurant-meta">
                      <span class="place-badge">Coming Soon</span>
                    </div>
                    <h3>${place}</h3>
                    <p class="restaurant-desc">This destination section is ready for expansion, just like the local app.</p>
                  </article>
                `
            }
          </div>
        </section>
      `;
    })
    .join("");

  root.onclick = onRestaurantClick;
}

function onDishClick(event) {
  const trigger = event.target.closest("[data-open-dish]");
  if (!trigger) return;
  event.preventDefault();
  const slug = trigger.dataset.openDish;
  const dish = state.dishes.find((item) => item.slug === slug);
  if (!dish) return;
  state.selectedDish = dish;
  openModal({
    title: dish.name,
    image: dish.image,
    summary: dishResearchSummaries[dish.name] || dish.summary || dish.description,
    badges: [dish.category, dish.foodType, dish.spiceLevel],
    boxes: [
      { title: "Why try it", text: dish.description },
      { title: "History", text: dish.history },
      { title: "Tourist Tip", text: dish.touristTip },
      { title: "Typical price", text: dish.priceRange }
    ],
    actions: `<a href="./dishes.html" class="wazwan-btn-primary">Explore all dishes</a>`
  });
}

function onDishKeyDown(event) {
  const trigger = event.target.closest("[data-open-dish]");
  if (!trigger) return;
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    onDishClick(event);
  }
}

function onRestaurantClick(event) {
  const trigger = event.target.closest("[data-open-restaurant]");
  if (!trigger) return;
  event.preventDefault();
  const slug = trigger.dataset.openRestaurant;
  const restaurant = state.restaurants.find((item) => item.slug === slug);
  if (!restaurant) return;

  openModal({
    title: restaurant.name,
    image: restaurant.image,
    summary: restaurant.description,
    badges: [restaurant.priceLevel, `${restaurant.rating} / 5`, restaurant.authentic ? "Authentic" : "Dining Spot"],
    boxes: [
      { title: "Location", text: restaurant.location },
      { title: "Phone", text: restaurant.phoneNumber },
      { title: "Known Dishes", text: restaurant.linkedDishes.join(", ") },
      { title: "Map", text: "Google Maps link and tap-to-call are available below." }
    ],
    actions: `
      <a href="${restaurant.mapUrl}" target="_blank" rel="noreferrer" class="wazwan-btn-primary">Open in Google Maps</a>
      <a href="tel:${restaurant.phoneNumber.replace(/[^\d+]/g, "")}" class="restaurant-map-link">Call Restaurant</a>
    `
  });
}

function openModal({ title, image, summary, badges, boxes, actions }) {
  const modal = qs("[data-modal]");
  qs("[data-modal-title]").textContent = title;
  qs("[data-modal-image]").src = image;
  qs("[data-modal-image]").alt = title;
  qs("[data-modal-summary]").textContent = summary;
  qs("[data-modal-badges]").innerHTML = badges
    .map((badge) => `<span class="place-badge">${badge}</span>`)
    .join("");
  qs("[data-modal-boxes]").innerHTML = boxes
    .map(
      (box) => `
        <article class="modal-box">
          <h4>${box.title}</h4>
          <p>${box.text}</p>
        </article>
      `
    )
    .join("");
  qs("[data-modal-actions]").innerHTML = actions;
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = qs("[data-modal]");
  if (!modal) return;
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
}

function wireModal() {
  const modal = qs("[data-modal]");
  if (!modal) return;

  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function wireFilters() {
  const category = qs("[data-filter-category]");
  const foodType = qs("[data-filter-foodtype]");
  const budget = qs("[data-filter-budget]");
  const search = qs("[data-filter-search]");

  if (!category) return;

  category.addEventListener("change", () => {
    state.filters.category = category.value;
    renderDishesPage();
  });

  foodType.addEventListener("change", () => {
    state.filters.foodType = foodType.value;
    renderDishesPage();
  });

  budget.addEventListener("input", () => {
    state.filters.budget = budget.value;
    renderDishesPage();
  });

  if (search) {
    search.addEventListener("input", () => {
      state.filters.search = search.value;
      renderDishesPage();
    });
  }
}

async function bootstrap() {
  const [dishes, restaurants] = await Promise.all([
    loadJson("./data/dishes.json"),
    loadJson("./data/restaurants.json")
  ]);

  state.dishes = dishes;
  state.restaurants = restaurants;
  normalizeData();
  renderHome();
  renderDishesPage();
  renderRestaurantsPage();
  wireModal();
  wireFilters();
}

bootstrap().catch((error) => {
  console.error(error);
  const shell = document.body;
  if (shell) {
    shell.innerHTML = `<div style="padding:32px;color:#8b1a2e;font-family:Georgia,serif;">Failed to load website data. If you're opening this directly from GitHub Pages, make sure the JSON files were deployed too.</div>`;
  }
});
