export type AlchemyKind = "Potion" | "Decoction" | "Oil" | "Bomb";

export interface AlchemyItem {
  id: string;
  name: string;
  kind: AlchemyKind;
  effect: string;
  ingredients: string;
  recipe: string;
  tiers: string;
}

const TIER =
  "Enhanced needs Alcohest + the base potion + extra ingredients; Superior needs White Gull + the Enhanced potion. Recipes from herbalists (Gremist in Skellige stocks Superior).";

function p(
  id: string,
  name: string,
  effect: string,
  ingredients: string,
  recipe: string,
): AlchemyItem {
  return { id, name, kind: "Potion", effect, ingredients, recipe, tiers: TIER };
}

function d(id: string, name: string, effect: string, mutagen: string, herbs: string): AlchemyItem {
  return {
    id,
    name,
    kind: "Decoction",
    effect,
    ingredients: `1x Dwarven Spirit, 1x ${mutagen}, ${herbs}`,
    recipe: "Recipe learned from the bestiary entry / herbalists. Lasts 30 minutes, 50 toxicity.",
    tiers: "Decoctions have one tier only. Brew once, refill with strong alcohol when meditating.",
  };
}

function o(id: string, name: string, vs: string, ingredients: string): AlchemyItem {
  return {
    id,
    name,
    kind: "Oil",
    effect: `+10% attack power against ${vs} (Enhanced +25%, Superior +50%).`,
    ingredients,
    recipe: "Recipes from herbalists and chests. Apply to the silver sword (steel for Beast Oil).",
    tiers: TIER,
  };
}

function b(id: string, name: string, effect: string, ingredients: string): AlchemyItem {
  return {
    id,
    name,
    kind: "Bomb",
    effect,
    ingredients,
    recipe: "Recipes from herbalists and chests. Refills when meditating with strong alcohol.",
    tiers: TIER,
  };
}

export const alchemyItems: AlchemyItem[] = [
  p("swallow", "Swallow", "Accelerates Vitality regeneration for 20s; pauses 2s when hit (Superior keeps working in combat).", "1x Dwarven Spirit, 5x Celandine, 1x Drowner Brain", "Given in the White Orchard prologue."),
  p("thunderbolt", "Thunderbolt", "Increases Attack Power for 30s (Superior: 100% crit chance during storms).", "1x Dwarven Spirit, 2x Cortinarius, 1x Endrega Embryo", "Given in the White Orchard prologue."),
  p("tawny-owl", "Tawny Owl", "Accelerates Stamina regeneration (Superior never expires at night).", "1x Dwarven Spirit, 2x Verbena, 1x Arachas Venom", "Herbalists; recipe in White Orchard area."),
  p("cat", "Cat", "See in total darkness for 4 minutes.", "1x Dwarven Spirit, 4x Berbercane Fruit, 2x Water Essence", "Herbalists, including Tomira in White Orchard."),
  p("black-blood", "Black Blood", "Your blood injures vampires and necrophages that wound you.", "1x Dwarven Spirit, 4x Ghoul's Blood, 2x Sewant Mushrooms", "Herbalist in southern Novigrad."),
  p("blizzard", "Blizzard", "Slows time briefly whenever you slay an enemy.", "1x Dwarven Spirit, 5x White Myrtle Petals, 1x Golem's Heart", "Herbalist in Hierarch Square, Novigrad."),
  p("full-moon", "Full Moon", "Increases maximum Vitality for 60s (Superior also heals by that amount).", "1x Dwarven Spirit, 1x Dark Essence, 2x Wolfsbane", "Herbalist in Oxenfurt."),
  p("golden-oriole", "Golden Oriole", "Immunity to poison; cures poison already active (Superior heals from poison).", "1x Dwarven Spirit, 4x Blowball, 1x Light Essence", "Herbalists; Keira Metz sells alchemy recipes."),
  p("killer-whale", "Killer Whale", "Increases breath underwater and improves vision while diving.", "1x Dwarven Spirit, 5x Buckthorn, 1x Drowner Tongue", "Herbalists in Skellige and Novigrad."),
  p("maribor-forest", "Maribor Forest", "Accelerates Adrenaline Point generation.", "1x Dwarven Spirit, 5x Berbercane Fruit, 1x Drowner Tongue", "Herbalists."),
  p("petris-philter", "Petri's Philter", "Increases Sign intensity (Superior makes Signs always apply their effect).", "1x Dwarven Spirit, 5x Arenaria, 1x Specter Dust", "Herbalists."),
  p("white-honey", "White Honey", "Clears all potion effects and toxicity. The reset button.", "1x Dwarven Spirit, 1x Honeysuckle", "Herbalists everywhere; brew early."),
  p("white-raffards", "White Rafford's Decoction", "Instantly restores a chunk of Vitality (Superior restores it fully and grants brief immunity).", "1x Dwarven Spirit, 2x Ribleaf, 4x Nekker Heart", "Herbalists."),
  p("wolf", "Wolf", "Increases critical hit chance.", "1x Dwarven Spirit, 5x Wolf's Liver, 2x Wolf's Bane (Wolfsbane)", "Herbalists."),
  p("potion-of-clearance", "Potion of Clearance", "Returns all spent Ability Points so you can respec. Cannot be brewed.", "Bought only — about 1,000 crowns", "Keira Metz, Gremist, and a few other vendors."),
  d("alghoul-decoction", "Alghoul Decoction", "Adrenaline Points generate faster until you take a hit.", "Alghoul Bone Marrow", "5x Lesser Red Mutagen, 1x Buckthorn"),
  d("ancient-leshen-decoction", "Ancient Leshen Decoction", "Each Sign cast increases Stamina regeneration for the fight.", "Ancient Leshen Mutagen", "1x Mandrake Root, 1x Ginatia Petals, 1x Honeysuckle"),
  d("arachas-decoction", "Arachas Decoction", "Less damage taken the lighter your armour and inventory.", "Arachas Mutagen", "1x White Myrtle Petals"),
  d("basilisk-decoction", "Basilisk Decoction", "Random Sign intensity bonus at dusk and dawn.", "Basilisk Mutagen", "1x Blowball, 1x Fool's Parsley Leaves, 1x Buckthorn"),
  d("chort-decoction", "Chort Decoction", "Complete resistance to Stagger; knock-down becomes stagger.", "Chort Mutagen", "1x Puffball, 1x Cortinarius"),
  d("cockatrice-decoction", "Cockatrice Decoction", "All alchemy creations gain one extra charge.", "Cockatrice Mutagen", "1x Crow's Eye, 1x Ergot Seeds"),
  d("doppler-decoction", "Doppler Decoction", "Increased critical hit damage when attacking from behind.", "Doppler Mutagen", "1x Han Fiber, 1x Longrube"),
  d("earth-elemental-decoction", "Earth Elemental Decoction", "Increases resistance to Vitality-draining effects in combat.", "Earth Elemental Mutagen", "1x Balisse Fruit, 1x Pringrape"),
  d("ekimmara-decoction", "Ekimmara Decoction", "Damage dealt to foes restores Vitality.", "Ekimmara Mutagen", "1x White Myrtle Petals, 1x Mandrake Root"),
  d("fiend-decoction", "Fiend Decoction", "Increases the weight you can carry without being overburdened.", "Fiend Mutagen", "1x Hellebore Petals, 1x Arenaria"),
  d("foglet-decoction", "Foglet Decoction", "Increases Sign intensity during cloudy weather.", "Foglet Mutagen", "1x Fool's Parsley Leaves, 1x Blowball"),
  d("forktail-decoction", "Forktail Decoction", "Mixing strong attacks, fast attacks and Signs boosts the next of each.", "Forktail Mutagen", "1x Moleyarrow, 1x Bryonia"),
  d("grave-hag-decoction", "Grave Hag Decoction", "Each foe slain restores Vitality; full Vitality increases damage.", "Grave Hag Mutagen", "1x Honeysuckle, 1x Ginatia Petals"),
  d("griffin-decoction", "Griffin Decoction", "Taking damage raises resistances for the rest of the fight.", "Griffin Mutagen", "1x Wolf's Liver, 1x Bryonia"),
  d("katakan-decoction", "Katakan Decoction", "Increases critical hit chance.", "Katakan Mutagen", "1x Arenaria"),
  d("leshen-decoction", "Leshen Decoction", "A portion of damage dealt is reflected back at the attacker.", "Leshen Mutagen", "1x Moleyarrow, 1x Pringrape"),
  d("nekker-warrior-decoction", "Nekker Warrior Decoction", "Mounts never panic; +50% mounted combat damage.", "Nekker Warrior Mutagen", "1x Fool's Parsley Leaves, 1x Ranogrin"),
  d("nightwraith-decoction", "Nightwraith Decoction", "Maximum Vitality rises with each foe slain, until you meditate.", "Nightwraith Mutagen", "1x Ginatia Petals, 1x Blowball"),
  d("noonwraith-decoction", "Noonwraith Decoction", "Complete immunity to knock-down, hypnosis, stun and blindness.", "Noonwraith Mutagen", "1x Ginatia Petals, 1x Ergot Seeds"),
  d("reliever-decoction", "Reliever's Decoction", "Decreases damage taken and increases damage dealt against specters.", "Specter Mutagen", "1x Sewant Mushrooms, 1x Mistletoe"),
  d("succubus-decoction", "Succubus Decoction", "Attack Power grows over the course of a fight.", "Succubus Mutagen", "1x Green Mold, 1x Allspice"),
  d("troll-decoction", "Troll Decoction", "Regenerates Vitality in and out of combat.", "Troll Mutagen", "1x Crow's Eye, 1x Hellebore Petals"),
  d("water-hag-decoction", "Water Hag Decoction", "Damage dealt increases when Vitality is at maximum.", "Water Hag Mutagen", "1x Berbercane Fruit, 1x Blowball"),
  d("werewolf-decoction", "Werewolf Decoction", "Running, sprinting and jumping outside combat cost no Stamina.", "Werewolf Mutagen", "1x Beggartick Blossoms, 1x Hop Umbels"),
  d("wraith-decoction", "Wraith Decoction", "When a hit would drain over a third of your Vitality, Quen triggers free.", "Wraith Mutagen", "1x Bryonia, 1x Nostrix"),
  d("wyvern-decoction", "Wyvern Decoction", "Each successive hit in a fight increases Attack Power until you take damage.", "Wyvern Mutagen", "1x Moleyarrow, 1x Ribleaf"),
  o("beast-oil", "Beast Oil", "beasts", "1x Dog Tallow, 2x Wolf's Liver"),
  o("cursed-oil", "Cursed Oil", "cursed ones", "1x Dog Tallow, 4x Wolfsbane"),
  o("draconid-oil", "Draconid Oil", "draconids", "1x Dog Tallow, 4x Ergot Seeds"),
  o("elementa-oil", "Elementa Oil", "elementa", "1x Dog Tallow, 4x Puffball"),
  o("hangmans-venom", "Hanged Man's Venom", "humans and nonhumans", "1x Dog Tallow, 4x Arenaria"),
  o("hybrid-oil", "Hybrid Oil", "hybrids", "1x Dog Tallow, 4x White Myrtle Petals"),
  o("insectoid-oil", "Insectoid Oil", "insectoids", "1x Dog Tallow, 4x Ranogrin"),
  o("necrophage-oil", "Necrophage Oil", "necrophages", "1x Dog Tallow, 4x Beggartick Blossoms"),
  o("ogroid-oil", "Ogroid Oil", "ogroids", "1x Dog Tallow, 4x Ranogrin"),
  o("relict-oil", "Relict Oil", "relicts", "1x Dog Tallow, 5x Mistletoe"),
  o("specter-oil", "Specter Oil", "specters", "1x Dog Tallow, 4x Arenaria"),
  o("vampire-oil", "Vampire Oil", "vampires", "1x Dog Tallow, 4x Ducal Water"),
  b("dancing-star", "Dancing Star", "Sets foes in the blast on fire; destroys monster nests.", "1x Saltpeter, 2x Sulfur"),
  b("devils-puffball", "Devil's Puffball", "Releases a poison cloud; destroys monster nests.", "1x Saltpeter, 2x Sewant Mushrooms"),
  b("dimeritium-bomb", "Dimeritium Bomb", "Blocks magic and monster special abilities in the cloud.", "1x Saltpeter, 2x Dimeritium"),
  b("dragons-dream", "Dragon's Dream", "Releases flammable gas; ignite it with Igni for a huge explosion.", "1x Saltpeter, 2x Phosphorus"),
  b("grapeshot", "Grapeshot", "Shrapnel blast; destroys monster nests and grounds flying foes.", "1x Saltpeter, 2x Calcium Equum"),
  b("moon-dust", "Moon Dust", "Stops specters and vampires transforming or vanishing.", "1x Saltpeter, 2x Quicksilver Solution"),
  b("northern-wind", "Northern Wind", "Freezes foes in the blast solid.", "1x Saltpeter, 2x Ducal Water"),
  b("samum", "Samum", "Blinds foes in the blast.", "1x Saltpeter, 2x Celandine"),
];

export const alchemyKinds: AlchemyKind[] = ["Potion", "Decoction", "Oil", "Bomb"];
