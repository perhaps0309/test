// -------------------- data --------------------

const enchants = [
  // COMMON
  { name: "Greed", rarity: "Common",
    effect: "Increase Value", perLevel: "+2% Value",
    total15: "+30% Value",
    tags: ["value"]
  },
  { name: "Insight", rarity: "Common",
    effect: "Increase EXP", perLevel: "+5% EXP",
    total15: "+75% EXP",
    tags: ["exp"]
  },
  { name: "Sharpness", rarity: "Common",
    effect: "Increase DMG", perLevel: "+3% DMG",
    total15: "+45% DMG",
    tags: ["damage"]
  },
  { name: "Resistance", rarity: "Common",
    effect: "Take Less DMG", perLevel: "0.3% Less DMG",
    total15: "4.5% Less DMG",
    tags: ["defense"]
  },
  { name: "Health", rarity: "Common",
    effect: "Increase HP", perLevel: "+2% HP",
    total15: "+30% HP",
    tags: ["hp"]
  },
  { name: "Haste", rarity: "Common",
    effect: "Faster Atk Spd", perLevel: "+2% Atk Spd",
    total15: "+30% Atk Spd",
    tags: ["attack-speed"]
  },

  // UNCOMMON
  { name: "Greed+", rarity: "Uncommon",
    effect: "Increase Value", perLevel: "+4% Value",
    total15: "+60% Value",
    tags: ["value"]
  },
  { name: "Insight+", rarity: "Uncommon",
    effect: "Increase EXP", perLevel: "+10% EXP",
    total15: "+150% EXP",
    tags: ["exp"]
  },
  { name: "Power", rarity: "Uncommon",
    effect: "Increase DMG & HP", perLevel: "+2% DMG & HP",
    total15: "+30% DMG & HP",
    tags: ["damage", "hp"]
  },
  { name: "Health+", rarity: "Uncommon",
    effect: "Increase HP", perLevel: "+3% HP",
    total15: "+45% HP",
    tags: ["hp"]
  },
  { name: "Looting", rarity: "Uncommon",
    effect: "Chance for Better Mob Loot", perLevel: "+1% Loot Quality",
    total15: "+15% Loot Quality",
    tags: ["loot-quality"]
  },
  { name: "Critical", rarity: "Uncommon",
    effect: "Chance for 3x DMG", perLevel: "+1% Chance",
    total15: "+15% Chance",
    tags: ["damage"]
  },

  // RARE
  { name: "Greed++", rarity: "Rare",
    effect: "Increase Value", perLevel: "+6% Value",
    total15: "+90% Value",
    tags: ["value"]
  },
  { name: "Insight++", rarity: "Rare",
    effect: "Increase EXP", perLevel: "+15% EXP",
    total15: "+225% EXP",
    tags: ["exp"]
  },
  { name: "Sharpness+", rarity: "Rare",
    effect: "Increase DMG", perLevel: "+5% DMG",
    total15: "+75% DMG",
    tags: ["damage"]
  },
  { name: "Resistance+", rarity: "Rare",
    effect: "Take Less DMG", perLevel: "0.5% Less DMG",
    total15: "7.5% Less DMG",
    tags: ["defense"]
  },
  { name: "Health++", rarity: "Rare",
    effect: "Increase HP", perLevel: "+5% HP",
    total15: "+75% HP",
    tags: ["hp"]
  },
  { name: "Healing", rarity: "Rare",
    effect: "Heal After Kill", perLevel: "+0.5% HP per kill",
    total15: "+7.5% HP per kill",
    tags: ["heal-on-kill"]
  },
  { name: "Glittering", rarity: "Rare",
    effect: "More Gems", perLevel: "+2% Gems",
    total15: "+30% Gems",
    tags: ["gems"]
  },
  { name: "Shards", rarity: "Rare",
    effect: "More Shards", perLevel: "+0.5% Shards",
    total15: "+7.5% Shards",
    tags: ["shards"]
  },
  { name: "Greedbound", rarity: "Rare",
    effect: "Increase Value per Kill on Sword (200% Max)",
    perLevel: "+1% Value per kill",
    total15: "Stacks up to +200% Value",
    tags: ["value", "value-scaling"]
  },

  // EPIC
  { name: "Fortune", rarity: "Epic",
    effect: "Increase Value", perLevel: "+10% Value",
    total15: "+150% Value",
    tags: ["value"]
  },
  { name: "Judgement", rarity: "Epic",
    effect: "Increase EXP", perLevel: "+20% EXP",
    total15: "+300% EXP",
    tags: ["exp"]
  },
  { name: "Power+", rarity: "Epic",
    effect: "Increase DMG & HP", perLevel: "+4% DMG & HP",
    total15: "+60% DMG & HP",
    tags: ["damage", "hp"]
  },
  { name: "Healing+", rarity: "Epic",
    effect: "Heal After Kill", perLevel: "+1% HP per kill",
    total15: "+15% HP per kill",
    tags: ["heal-on-kill"]
  },
  { name: "Looting+", rarity: "Epic",
    effect: "Chance for Better Mob Loot", perLevel: "+2% Loot Quality",
    total15: "+30% Loot Quality",
    tags: ["loot-quality"]
  },
  { name: "Haste+", rarity: "Epic",
    effect: "Faster Atk Spd", perLevel: "+4% Atk Spd",
    total15: "+60% Atk Spd",
    tags: ["attack-speed"]
  },
  { name: "Luck", rarity: "Epic",
    effect: "Increase Ascender Luck", perLevel: "+2% Ascender Luck",
    total15: "+30% Ascender Luck",
    tags: ["ascender-luck"]
  },
  { name: "Monster", rarity: "Epic",
    effect: "Increase Monster Luck", perLevel: "+2% Monster Luck",
    total15: "+30% Monster Luck",
    tags: ["monster-luck"]
  },
  { name: "Critical+", rarity: "Epic",
    effect: "Chance for 3x DMG", perLevel: "+2.5% Chance",
    total15: "+37.5% Chance",
    tags: ["damage"]
  },
  { name: "Bloodbound", rarity: "Epic",
    effect: "Increase DMG per Kill on Sword (500% Max)",
    perLevel: "+1% DMG per kill",
    total15: "Stacks up to +500% DMG",
    tags: ["damage-scaling"]
  },
  { name: "Accelerator", rarity: "Epic",
    effect: "Increase Ascender Speed", perLevel: "+1% Ascender Speed",
    total15: "+15% Ascender Speed",
    tags: ["ascender-speed"]
  },

  // LEGENDARY
  { name: "Fortune+", rarity: "Legendary",
    effect: "Increase Value", perLevel: "+15% Value",
    total15: "+225% Value",
    tags: ["value"]
  },
  { name: "Judgement+", rarity: "Legendary",
    effect: "Increase EXP", perLevel: "+30% EXP",
    total15: "+450% EXP",
    tags: ["exp"]
  },
  { name: "Sharpness++", rarity: "Legendary",
    effect: "Increase DMG", perLevel: "+7% DMG",
    total15: "+105% DMG",
    tags: ["damage"]
  },
  { name: "Resistance++", rarity: "Legendary",
    effect: "Take Less DMG", perLevel: "0.7% Less DMG",
    total15: "10.5% Less DMG",
    tags: ["defense"]
  },
  { name: "Health+3", rarity: "Legendary",
    effect: "Increase HP", perLevel: "+7% HP",
    total15: "+105% HP",
    tags: ["hp"]
  },
  { name: "Berserk", rarity: "Legendary",
    effect: "Increase DMG when below 50% HP", perLevel: "+5% DMG",
    total15: "+75% DMG (<50% HP)",
    tags: ["damage"]
  },
  { name: "Luck+", rarity: "Legendary",
    effect: "Increase Ascender Luck", perLevel: "+3% Ascender Luck",
    total15: "+45% Ascender Luck",
    tags: ["ascender-luck"]
  },
  { name: "Monster+", rarity: "Legendary",
    effect: "Increase Monster Luck", perLevel: "+5% Monster Luck",
    total15: "+75% Monster Luck",
    tags: ["monster-luck"]
  },
  { name: "Glittering+", rarity: "Legendary",
    effect: "More Gems", perLevel: "+5% Gems",
    total15: "+75% Gems",
    tags: ["gems"]
  },
  { name: "Shards+", rarity: "Legendary",
    effect: "More Shards", perLevel: "+1% Shards",
    total15: "+15% Shards",
    tags: ["shards"]
  },
  { name: "Greedbound+", rarity: "Legendary",
    effect: "Increase Value per Kill on Sword (500% Max)",
    perLevel: "+1% Value per kill",
    total15: "Stacks up to +500% Value",
    tags: ["value", "value-scaling"]
  },

  // MYTHIC
  { name: "Sharpness+3", rarity: "Mythic",
    effect: "Increase DMG", perLevel: "+10% DMG",
    total15: "+150% DMG",
    tags: ["damage"]
  },
  { name: "Resistance+3", rarity: "Mythic",
    effect: "Take Less DMG", perLevel: "+1% Less DMG",
    total15: "+15% Less DMG",
    tags: ["defense"]
  },
  { name: "Power++", rarity: "Mythic",
    effect: "Increase DMG & HP", perLevel: "+6% DMG & HP",
    total15: "+90% DMG & HP",
    tags: ["damage", "hp"]
  },
  { name: "Healing++", rarity: "Mythic",
    effect: "Heal After Kill", perLevel: "+2% HP per kill",
    total15: "+30% HP per kill",
    tags: ["heal-on-kill"]
  },
  { name: "Haste++", rarity: "Mythic",
    effect: "Faster Atk Spd", perLevel: "+6% Atk Spd",
    total15: "+90% Atk Spd",
    tags: ["attack-speed"]
  },
  { name: "Blessed", rarity: "Mythic",
    effect: "Increase Ascender Luck", perLevel: "+5% Ascender Luck",
    total15: "+75% Ascender Luck",
    tags: ["ascender-luck"]
  },
  { name: "Monster++", rarity: "Mythic",
    effect: "Increase Monster Luck", perLevel: "+10% Monster Luck",
    total15: "+150% Monster Luck",
    tags: ["monster-luck"]
  },
  { name: "Thorns", rarity: "Mythic",
    effect: "Deal Back Incoming DMG", perLevel: "1% of your DMG",
    total15: "15% of your DMG",
    tags: ["reflect"]
  },
  { name: "Bloodbound+", rarity: "Mythic",
    effect: "Increase DMG per Kill on Sword (1000% Max)",
    perLevel: "+1% DMG per kill",
    total15: "Stacks up to +1000% DMG",
    tags: ["damage-scaling"]
  },
  { name: "Accelerator+", rarity: "Mythic",
    effect: "Increase Ascender Speed", perLevel: "+2% Ascender Speed",
    total15: "+30% Ascender Speed",
    tags: ["ascender-speed"]
  },

  // EXOTIC
  { name: "Fortune++", rarity: "Exotic",
    effect: "Increase Value", perLevel: "+20% Value",
    total15: "+300% Value",
    tags: ["value"]
  },
  { name: "Judgement++", rarity: "Exotic",
    effect: "Increase EXP", perLevel: "+50% EXP",
    total15: "+750% EXP",
    tags: ["exp"]
  },
  { name: "Madness", rarity: "Exotic",
    effect: "Increase DMG when below 50% HP", perLevel: "+10% DMG",
    total15: "+150% DMG (<50% HP)",
    tags: ["damage"]
  },
  { name: "Blessed+", rarity: "Exotic",
    effect: "Increase Ascender Luck", perLevel: "+7% Ascender Luck",
    total15: "+105% Ascender Luck",
    tags: ["ascender-luck"]
  },
  { name: "Monster+3", rarity: "Exotic",
    effect: "Increase Monster Luck", perLevel: "+15% Monster Luck",
    total15: "+225% Monster Luck",
    tags: ["monster-luck"]
  },
  { name: "Looting++", rarity: "Exotic",
    effect: "Chance for Better Mob Loot", perLevel: "+3% Loot Quality",
    total15: "+45% Loot Quality",
    tags: ["loot-quality"]
  },
  { name: "Glittering++", rarity: "Exotic",
    effect: "More Gems", perLevel: "+10% Gems",
    total15: "+150% Gems",
    tags: ["gems"]
  },
  { name: "Vampiric", rarity: "Exotic",
    effect: "Heal After Kill", perLevel: "+3% HP per kill",
    total15: "+45% HP per kill",
    tags: ["heal-on-kill"]
  },
  { name: "Shards++", rarity: "Exotic",
    effect: "More Shards", perLevel: "+2% Shards",
    total15: "+30% Shards",
    tags: ["shards"]
  },
  { name: "Thorns+", rarity: "Exotic",
    effect: "Deal Back Incoming DMG", perLevel: "2% of your DMG",
    total15: "30% of your DMG",
    tags: ["reflect"]
  },

  // ANCIENT
  { name: "Fortune+3", rarity: "Ancient",
    effect: "Increase Value", perLevel: "+30% Value",
    total15: "+450% Value",
    tags: ["value"]
  },
  { name: "Judgement+3", rarity: "Ancient",
    effect: "Increase EXP", perLevel: "+75% EXP",
    total15: "+1125% EXP",
    tags: ["exp"]
  },
  { name: "Sharpness+4", rarity: "Ancient",
    effect: "Increase DMG", perLevel: "+20% DMG",
    total15: "+300% DMG",
    tags: ["damage"]
  },
  { name: "Resistance+4", rarity: "Ancient",
    effect: "Take Less DMG", perLevel: "+1.5% Less DMG",
    total15: "+22.5% Less DMG",
    tags: ["defense"]
  },
  { name: "Health+4", rarity: "Ancient",
    effect: "Increase HP", perLevel: "+10% HP",
    total15: "+150% HP",
    tags: ["hp"]
  },
  { name: "Blessed++", rarity: "Ancient",
    effect: "Increase Ascender Luck", perLevel: "+10% Ascender Luck",
    total15: "+150% Ascender Luck",
    tags: ["ascender-luck"]
  },
  { name: "Monster+4", rarity: "Ancient",
    effect: "Increase Monster Luck", perLevel: "+20% Monster Luck",
    total15: "+300% Monster Luck",
    tags: ["monster-luck"]
  },
  { name: "Looting+3", rarity: "Ancient",
    effect: "Chance for Better Mob Loot", perLevel: "+5% Loot Quality",
    total15: "+75% Loot Quality",
    tags: ["loot-quality"]
  },
  { name: "Glittering+3", rarity: "Ancient",
    effect: "More Gems", perLevel: "+20% Gems",
    total15: "+300% Gems",
    tags: ["gems"]
  },
  { name: "Shards+3", rarity: "Ancient",
    effect: "More Shards", perLevel: "+3% Shards",
    total15: "+45% Shards",
    tags: ["shards"]
  },
  { name: "Bloodbound++", rarity: "Ancient",
    effect: "Increase DMG per Kill on Sword (2000% Max)",
    perLevel: "+1% DMG per kill",
    total15: "Stacks up to +2000% DMG",
    tags: ["damage-scaling"]
  },
  { name: "Greedbound++", rarity: "Ancient",
    effect: "Increase Value per Kill on Sword (10000% Max)",
    perLevel: "+1% Value per kill",
    total15: "Stacks up to +10000% Value",
    tags: ["value", "value-scaling"]
  },
  { name: "Duality", rarity: "Ancient",
    effect: "Roll +1 More Time in the Ascender",
    perLevel: "Flat",
    total15: "+1 Ascender Roll",
    tags: ["ascender-rolls"]
  },

  // SECRET
  { name: "Prosperity", rarity: "Secret",
    effect: "Increase Value & EXP", perLevel: "+50% Value & EXP",
    total15: "+750% Value & EXP",
    tags: ["value", "exp"]
  },
  { name: "Beast", rarity: "Secret",
    effect: "Increase DMG & HP", perLevel: "+25% DMG & HP",
    total15: "+375% DMG & HP",
    tags: ["damage", "hp"]
  },
  { name: "Clover", rarity: "Secret",
    effect: "Increase Ascender & Monster Luck", perLevel: "+15% Luck",
    total15: "+225% Ascender & Monster Luck",
    tags: ["ascender-luck", "monster-luck"]
  },
  { name: "Trinity", rarity: "Secret",
    effect: "Roll +2 More Times in the Ascender",
    perLevel: "Flat",
    total15: "+2 Ascender Rolls",
    tags: ["ascender-rolls"]
  },
  { name: "Accelerator++", rarity: "Secret",
    effect: "Increase Ascender Speed", perLevel: "+4% Ascender Speed",
    total15: "+60% Ascender Speed",
    tags: ["ascender-speed"]
  },
  { name: "Bloodbound+++", rarity: "Secret",
    effect: "Increase DMG per Kill on Sword (2000% Max)",
    perLevel: "+1% DMG per kill",
    total15: "Stacks up to +2000% DMG",
    tags: ["damage-scaling"]
  }
];

// -------------------- rendering & filters --------------------

const tbody = document.getElementById("enchantTableBody");
const searchInput = document.getElementById("searchInput");
const rarityFilter = document.getElementById("rarityFilter");
const tagCheckboxes = Array.from(document.querySelectorAll(".tag-filter"));
const clearBtn = document.getElementById("clearFiltersBtn");
const rowCount = document.getElementById("rowCount");
const headerCells = Array.from(document.querySelectorAll("th[data-sort]"));

let currentSort = { key: "rarity", direction: 1 }; // default sort

function getSelectedTags() {
  return tagCheckboxes.filter(cb => cb.checked).map(cb => cb.value);
}

function normalize(str) {
  return str.toLowerCase();
}

function filterEnchants() {
  const search = normalize(searchInput.value.trim());
  const rarity = rarityFilter.value;
  const selectedTags = getSelectedTags();

  return enchants.filter(e => {
    if (rarity !== "all" && e.rarity !== rarity) return false;

    if (search) {
      const hay = `${e.name} ${e.effect} ${e.rarity}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }

    if (selectedTags.length > 0) {
      // enchant must match at least one selected tag
      if (!e.tags.some(tag => selectedTags.includes(tag))) return false;
    }

    return true;
  });
}

function compare(a, b, key) {
  const dir = currentSort.direction;
  if (key === "rarity") {
    const order = [
      "Common", "Uncommon", "Rare", "Epic",
      "Legendary", "Mythic", "Exotic", "Ancient", "Secret"
    ];
    return dir * (order.indexOf(a.rarity) - order.indexOf(b.rarity));
  }

  if (key === "tags") {
    const at = a.tags.join(", ");
    const bt = b.tags.join(", ");
    return dir * at.localeCompare(bt);
  }

  return dir * String(a[key]).localeCompare(String(b[key]));
}

function renderTable() {
  const filtered = filterEnchants();
  const sorted = filtered.slice().sort((a, b) => compare(a, b, currentSort.key));

  tbody.innerHTML = "";
  for (const e of sorted) {
    const tr = document.createElement("tr");

    const rarityClass = `rarity-${e.rarity.replace(/\s+/g, "")}`;

    tr.innerHTML = `
      <td>${e.name}</td>
      <td><span class="rarity-pill ${rarityClass}">${e.rarity}</span></td>
      <td>${e.effect}</td>
      <td>${e.perLevel}</td>
      <td>${e.total15}</td>
      <td>${e.tags.map(t => `<span class="tag-pill">${t}</span>`).join("")}</td>
    `;

    tbody.appendChild(tr);
  }

  rowCount.textContent = `${sorted.length} enchants shown`;
}

// -------------------- events --------------------

searchInput.addEventListener("input", renderTable);
rarityFilter.addEventListener("change", renderTable);
tagCheckboxes.forEach(cb => cb.addEventListener("change", renderTable));

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  rarityFilter.value = "all";
  tagCheckboxes.forEach(cb => (cb.checked = false));
  currentSort = { key: "rarity", direction: 1 };
  renderTable();
});

headerCells.forEach(th => {
  th.addEventListener("click", () => {
    const key = th.dataset.sort;
    if (!key) return;
    if (currentSort.key === key) {
      currentSort.direction *= -1; // flip direction
    } else {
      currentSort.key = key;
      currentSort.direction = 1;
    }
    renderTable();
  });
});

// initial render
renderTable();
