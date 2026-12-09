  /* ===== MENU DATA ===== */
  const MENU = {
    breakfast: [
      { title: "All Day Breakfast", groups: [
        { name: "Eggs & Toast", items: [
          { name: "Eggs on Toast", price: "13", desc: "Your choice of poached, fried or scrambled eggs served on sourdough toast." },
          { name: "Breakfast Roll", price: "15", desc: "Fried egg, crispy bacon, chilli jam, slaw and red eye mayo." },
          { name: "Avo Delight", price: "23", desc: "Smashed avocado, cherry tomatoes, poached eggs, feta and dukkah on toast with Italian glaze." },
          { name: "Eggs Benny", price: "24", desc: "English muffin, spinach, poached eggs, hollandaise and chilli jam. Mushroom $24, bacon $25, smoked salmon $26." },
          { name: "Ocean Breakfast", price: "26.5", desc: "Smoked salmon on avocado toast with tomato corn salsa, poached eggs, hash brown and Italian herbs.", tag: "A" },
          { name: "Italian Scramble", price: "25", desc: "Scrambled eggs, double smoked ham, cheese, cherry tomato, chilli jam and Italian herbs on sourdough." }
        ]},
        { name: "Hearty Plates", items: [
          { name: "Big Breakfast", price: "28.5", desc: "Poached, scrambled or fried eggs, hash brown, bacon, mushroom, sausage, tomato and toast." },
          { name: "Vegetarian Breakfast", price: "27.5", desc: "Eggs your way, hash brown, smashed avo, mushroom, spinach, tomato, haloumi and toast.", tag: "V" },
          { name: "Spanish Skillet", price: "27", desc: "Baked eggs, lightly spiced tomatoes, beans, roasted capsicum, eggplant, chorizo, feta and toast." },
          { name: "Truffle Omelette", price: "23.5", desc: "Truffled mushrooms, double brie and chimichurri on grilled sourdough." }
        ]},
        { name: "Light & Bowls", items: [
          { name: "Green Bowl", price: "20.9", desc: "Tempeh, kale, quinoa, avocado, green peas, grapes, pickled ginger, heirloom tomato, corn, broccoli and sesame dressing. Add poached eggs $7.", tag: "V" },
          { name: "Acai Bowl", price: "20.5", desc: "Granola, coconut chips, banana and seasonal fruit." },
          { name: "Spelt & Maple Muesli", price: "19.5", desc: "Sweetened yoghurt, seasonal fruit and passionfruit." }
        ]}
      ]}
    ],
    specials: [
      { title: "Specials", groups: [
        { name: "Sweet & Savoury", items: [
          { name: "Buttermilk Pancake", price: "25", desc: "Mascarpone, fairy floss, fresh berries and maple syrup." },
          { name: "French Toast", price: "25", desc: "Brioche with coconut flake, berries, fairy floss, caramelised banana, mascarpone and maple syrup." },
          { name: "Corn Fritters", price: "25.5", desc: "Avocado salsa, chilli jam, poached eggs and grilled haloumi." },
          { name: "Miso Mushroom Bruschetta", price: "25", desc: "Miso mushroom, poached egg, blanched kale, parmesan and buttered corn on sourdough with beetroot hummus." }
        ]}
      ]}
    ],
    lunch: [
      { title: "Lunch", groups: [
        { name: "Salads & Bowls", items: [
          { name: "Cyprus Haloumi Salad", price: "23", desc: "Roasted sweet potato, grilled haloumi, quinoa, avocado, cucumber, cherry tomato, pine nuts and balsamic vinaigrette. Add chicken $7 or prawns $8.", tag: "GF" },
          { name: "Chicken & Mango Salad", price: "25", desc: "Grilled chicken, mango, grilled haloumi, avocado, carrot, cherry tomato, crispy lotus root and aioli.", tag: "GF" },
          { name: "Falafel Pita Bowl", price: "24.5", desc: "Beetroot and eggplant hummus, cucumber, cherry tomato, avocado, roasted vegetables and vinaigrette.", tag: "V" },
          { name: "Teriyaki Salmon Poke Bowl", price: "28.5", desc: "Teriyaki salmon, jasmine rice, edamame, pickled radish, corn, seaweed, carrot, avocado and wasabi dressing.", tag: "GF · A" }
        ]},
        { name: "Mains & Burgers", items: [
          { name: "Salt & Pepper Squid", price: "25.5", desc: "Served with chips, mixed salad and tartare.", tag: "A" },
          { name: "Fish & Chips", price: "25.5", desc: "Beer battered flathead with salad, chips and tartare.", tag: "A" },
          { name: "American Cheese Burger", price: "24.5", desc: "Beef patty, pickles, tomato, crispy lettuce, red onion and house sauce. Served with chips." },
          { name: "Chicken Schnitzel", price: "25", desc: "Golden crumbed chicken breast with chips, salad and gravy." },
          { name: "Chilli Garlic Gamberi Spaghetti", price: "26.5", desc: "Prawns, confit cherry tomato, garlic, lemon, basil and napolitana sauce with a touch of cream.", tag: "A" },
          { name: "Fish Taco", price: "25.5", desc: "Beer battered fish, lettuce, smashed avo, tomato corn salsa and tartare. Served with chips.", tag: "A" },
          { name: "Bowl of Chips", price: "10.9", desc: "Golden chips." }
        ]}
      ]}
    ],
    sides: [
      { title: "Sides", groups: [
        { name: "Add to your plate", items: [
          { name: "Spinach · Roasted Tomato · Hash Brown", price: "4", desc: "" },
          { name: "Smashed Avocado · Mushrooms · Baked Beans", price: "5", desc: "" },
          { name: "Bacon · Chorizo · Sausages · Haloumi · Sliced Avocado", price: "7", desc: "" },
          { name: "Smoked Salmon · Grilled Chicken", price: "7", desc: "" }
        ]}
      ]}
    ]
  };

  function renderMenu() {
    const wrap = document.getElementById("menuPanels");
    wrap.innerHTML = Object.entries(MENU).map(([key, sections]) => `
      <div class="panel ${key === "breakfast" ? "active" : ""}" id="panel-${key}" role="tabpanel" aria-labelledby="tab-${key}">
        <div class="cols">
          ${sections.map(sec => sec.groups.map(g => `
            <div class="group">
              <h3 class="group-title">${g.name}</h3>
              ${g.items.map(i => `
                <div class="item">
                  <h4>${i.name}${i.tag ? `<span class="tag">${i.tag}</span>` : ""}</h4>
                  <span class="price">$${i.price}</span>
                  ${i.desc ? `<p>${i.desc}</p>` : ""}
                </div>`).join("")}
            </div>`).join("")).join("")}
        </div>
      </div>`).join("");
  }

  /* Tabs (keyboard accessible) */
  const tabs = document.querySelectorAll(".tab");
  function selectTab(name) {
    tabs.forEach(t => {
      const on = t.dataset.tab === name;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === "panel-" + name));
  }
  tabs.forEach((t, idx) => {
    t.addEventListener("click", () => selectTab(t.dataset.tab));
    t.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        next.focus(); selectTab(next.dataset.tab);
      }
    });
  });

  /* Nav: solid after scroll, mobile menu, active link */
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  window.addEventListener("scroll", () => nav.classList.toggle("solid", window.scrollY > 60), { passive: true });
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  const sectionLinks = [...links.querySelectorAll("a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        sectionLinks.forEach(a => a.setAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id ? "true" : "false"));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["menu", "gallery", "visit", "book"].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });

  /* Reveal on scroll */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  /* Hero video: respect reduced motion and data-saver, and pause when off-screen */
  const video = document.getElementById("heroVideo");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (video) {
    if (reduce || saveData || window.innerWidth < 600) {
      video.removeAttribute("autoplay");
      video.pause();
      video.style.display = "none";
    } else {
      video.play().catch(() => { video.style.display = "none"; });
      const vio = new IntersectionObserver(([entry]) => {
        entry.isIntersecting ? video.play().catch(() => {}) : video.pause();
      });
      vio.observe(video);
    }
  }

  /* Booking form: validation + friendly confirmation (connect to your booking tool or email later) */
  const form = document.getElementById("bookingForm");
  const msg = document.getElementById("formMsg");
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("bDate").min = today;
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    const rules = {
      bName: v => v.trim().length >= 2 || "Please enter your name.",
      bDate: v => (v && v >= today) || "Please pick today or a later date.",
      bTime: v => v || "Please pick a time.",
      bPhone: v => /^[0-9+\s()-]{8,}$/.test(v.trim()) || "Please enter a valid phone number."
    };
    Object.entries(rules).forEach(([id, check]) => {
      const input = document.getElementById(id);
      const result = check(input.value);
      const err = form.querySelector(`[data-err="${id}"]`);
      if (result === true) { err.textContent = ""; input.removeAttribute("aria-invalid"); }
      else { err.textContent = result; input.setAttribute("aria-invalid", "true"); ok = false; }
    });
    if (!ok) { msg.textContent = ""; return; }
    msg.textContent = "Thank you. We've received your request and will confirm shortly.";
    form.reset();
    document.getElementById("bGuests").value = "2";
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  renderMenu();
  selectTab("breakfast");
