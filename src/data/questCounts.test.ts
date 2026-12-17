import { describe, expect, it } from "vitest";
import { questTabs } from "./questData";

const all = questTabs.flatMap((t) => t.sections.flatMap((s) => s.quests.map((q) => ({ ...q, tab: t.id, section: s.id }))));

describe("quest completeness", () => {
  it("White Orchard is complete", () => {
    const names = all.map((q) => q.name);
    for (const name of [
      "Kaer Morhen",
      "Lilac and Gooseberries",
      "The Beast of White Orchard",
      "The Incident at White Orchard",
      "Imperial Audience",
      "Twisted Firestarter",
      "A Frying Pan, Spick and Span",
      "Missing in Action",
      "On Death's Bed",
      "Precious Cargo",
      "Faithful Friend",
      "Contract: Devil by the Well",
      "Temerian Valuables",
      "Deserter Gold",
      "Dirty Funds",
      "Scavenger Hunt: Viper School Gear",
    ]) {
      expect(names, name).toContain(name);
    }
  });

  it("Velen is complete", () => {
    const names = all.map((q) => q.name);
    for (const name of [
      "In Ciri's Footsteps", "The Nilfgaardian Connection", "Bloody Baron",
      "Family Matters", "A Princess in Distress", "Ciri's Room",
      "Hunting a Witch", "Wandering in the Dark", "Ladies of the Wood",
      "The Whispering Hillock", "Return to Crookback Bog", "Funeral Pyres",
      "Wild at Heart", "Lynch Mob", "Fake Papers", "Bitter Harvest",
      "Fists of Fury: Velen", "Gwent: Velen Players", "Races: Crow's Perch",
      "Magic Lamp", "An Invitation from Keira Metz", "A Towerful of Mice",
      "A Favor for a Friend", "For the Advancement of Learning",
      "The Fall of the House of Reardon", "Ghosts of the Past",
      "Forefathers' Eve", "Last Rites", "Love's Cruel Snares",
      "Defender of the Faith", "Hazardous Goods", "A Dog's Life",
      "Fools' Gold", "A Greedy God", "The Truth is in the Stars",
      "Of Dairy and Darkness", "Death By Fire", "Witcher Wannabe",
      "Blood Ties", "Where the Cat and Wolf Play...", "Thou Shalt Not Pass",
      "Contract: Woodland Beast", "Contract: Shrieker",
      "Contract: The Griffin from the Highlands", "Contract: Missing Brother",
      "Contract: Jenny o' the Woods", "Contract: The Merry Widow",
      "Contract: Mysterious Tracks", "Contract: Swamp Thing",
      "Contract: Patrol Gone Missing",
      "Contract: The Mystery of the Byways Murders",
      "Contract: Phantom of the Trade Route",
      "Sunken Treasure", "Queen Zuleyka's Treasure", "Hidden from the World",
      "Tough Luck", "The Dead Have No Defense", "A Costly Mistake",
      "Sunken Chest", "Don't Play with the Gods", "A Plea Ignored",
      "Scavenger Hunt: Griffin School Gear",
      "Scavenger Hunt: Griffin School Gear Upgrade Diagrams - Part 1",
      "Scavenger Hunt: Griffin School Gear Upgrade Diagrams - Part 2",
    ]) {
      expect(names, name).toContain(name);
    }
    // Ciri's Story quests live in Main only, not duplicated in Side.
    expect(names.filter((n) => n === "Ciri's Story: The Race")).toHaveLength(1);
  });

  it("Novigrad and Oxenfurt are complete", () => {
    const names = all.map((q) => q.name);
    for (const name of [
      "Pyres of Novigrad", "Novigrad Dreaming", "Broken Flowers",
      "Get Junior", "Count Reuven's Treasure", "The Play's the Thing",
      "A Poet Under Pressure", "The Gangs of Novigrad", "Haunted House",
      "Fencing Lessons", "Honor Among Thieves", "A Feast for Crows",
      "A Favor for Radovid", "Redania's Most Wanted",
      "The Nobleman Statuette", "The Soldier Statuette",
      "A Matter of Life and Death", "Now or Never", "A Deadly Plot",
      "High Stakes", "Cabaret",
      "Race: The Great Erasmus Vegelbud Memorial Derby", "Carnal Sins",
      "A Dangerous Game", "An Eye for an Eye",
      "Message from an Old Friend", "The Dwarven Document Dilemma",
      "Hey, You Wanna Look at my Stuff?", "Novigrad, Closed City",
      "Following the Thread", "Warehouse of Woe", "A Tome Entombed",
      "Out On Your Arse!", "Fists of Fury: Novigrad",
      "Of Swords and Dumplings", "Novigrad Hospitality", "Little Red",
      "Empty Coop", "A Barnful of Trouble", "Spooked Mare", "The Volunteer",
      "Contract: An Elusive Thief", "Contract: Deadly Delights",
      "Contract: Doors Slamming Shut", "Contract: The White Lady",
      "Contract: Lord of the Wood", "Contract: The Apiarian Phantom",
      "Contract: The Oxenfurt Drunk",
      "Contract: The Creature from Oxenfurt Forest",
      "Out of the Frying Pan, into the Fire", "Battlefield Loot", "Dowry",
      "Scavenger Hunt: Cat School Gear",
      "Scavenger Hunt: Cat School Gear Upgrade Diagrams - Part 3",
      "Scavenger Hunt: Cat School Gear Upgrade Diagrams - Part 4",
    ]) {
      expect(names, name).toContain(name);
    }
  });

  it("Skellige is complete", () => {
    const names = all.map((q) => q.name);
    for (const name of [
      "Destination: Skellige", "The King is Dead – Long Live the King",
      "Echoes of the Past", "Missing Persons", "Nameless",
      "The Calm Before the Storm", "The Last Wish", "Possession",
      "The Lord of Undvik", "King's Gambit", "Coronation",
      "Worthy of Trust", "Brave Fools Die Young", "A Hallowed Horn",
      "From a Land Far, Far Away", "The Nithing", "Cave of Dreams",
      "Armed Assault", "The Family Blade", "A Bard's Beloved",
      "Shock Therapy", "Practicum in Advanced Alchemy",
      "Abandoned Sawmill", "Finders Keepers", "Peace Disturbed",
      "Taken as a Lass", "The Sad Tale of the Grossbart Brothers",
      "Fists of Fury: Skellige", "Stranger in a Strange Land",
      "Free Spirit", "The Path of Warriors", "In Wolf's Clothing",
      "For Fame and Glory", "The Price of Honor", "Iron Maiden",
      "Fists of Fury: Champion of Champions", "Master of the Arena",
      "In the Heart of the Woods", "The Tower Outta Nowheres",
      "Contract: Muire D'yaeblen", "Contract: The Phantom of Eldberg",
      "Contract: Missing Miners", "Contract: Dragon",
      "Contract: Missing Son", "Contract: Strange Beast",
      "Contract: Here Comes the Groom",
      "Freya Be Praised!", "X Marks the Spot", "Family Fortune",
      "Pearls of the Coast", "Inheritance", "Nilfgaardian Treasure",
      "Unlucky's Treasure", "Ironsides' Treasure", "Hidden in the Depths",
      "Hard Times", "Precious Haul", "Shortcut", "Not Only Eagles Dare",
      "Scavenger Hunt: Griffin School Gear Upgrade Diagrams - Part 3",
      "Scavenger Hunt: Bear School Gear",
      "Scavenger Hunt: Bear School Gear Upgrade Diagrams - Part 1",
      "Scavenger Hunt: Bear School Gear Upgrade Diagrams - Part 2",
    ]) {
      expect(names, name).toContain(name);
    }
    expect(names.filter((n) => n === "Contract: The Phantom of Eldberg")).toHaveLength(1);
  });

  it("Kaer Morhen and the endgame are complete", () => {
    const names = all.map((q) => q.name);
    for (const name of [
      "Ugly Baby", "The Final Trial", "To Bait a Forktail…",
      "Disturbance", "No Place Like Home", "Va faill, Elaine",
      "Brothers In Arms: Nilfgaard", "Brothers In Arms: Velen",
      "Brothers In Arms: Novigrad", "Brothers In Arms: Skellige",
      "The Isle of Mists", "The Battle of Kaer Morhen", "The Bastion",
      "Greenhouse Effect", "The Witchers' Forge",
      "Blood on the Battlefield", "Bald Mountain", "Final Preparations",
      "Through Time and Space", "Payback", "Blindingly Obvious",
      "Battle Preparations", "The Sunstone", "Child of the Elder Blood",
      "Veni Vidi Vigo", "Skjall's Grave", "On Thin Ice",
      "Tedd Deireadh, The Final Age", "Something Ends, Something Begins",
      "It Takes Three to Tango", "Reason of State",
      "Scavenger Hunt: Wolf School Gear",
      "Scavenger Hunt: Wolf School Gear Upgrade Diagrams - Part 4",
    ]) {
      expect(names, name).toContain(name);
    }
  });

  it("Hearts of Stone is complete", () => {
    const names = all.map((q) => q.name);
    for (const name of [
      "Evil's Soft First Touches", "Open Sesame!",
      "Open Sesame: Witcher Seasonings", "Dead Man's Party",
      "Open Sesame: The Safecracker", "Open Sesame: Breaking and Entering",
      "Scenes From a Marriage", "Whatsoever a Man Soweth...",
      "A Midnight Clear", "Enchanting: Start-up Costs",
      "Enchanting: Quality Has Its Price", "Swift as the Western Winds",
      "Without a Trace", "Avid Collector",
      "The Sword, Famine and Perfidy", "The Drakenborg Redemption",
      "Rose on a Red Field", "From Ofier's Distant Shores",
      "Tinker, Hunter, Soldier, Spy", "The Royal Air Force",
      "The Cursed Chapel", "A Surprise Inheritance", "A Dark Legacy",
      "The Secret Life of Count Romilly",
    ]) {
      expect(names, name).toContain(name);
    }
    expect(names.filter((n) => n === "The Cursed Chapel")).toHaveLength(1);
    expect(names.filter((n) => n === "An Eye for an Eye")).toHaveLength(1);
    expect(names.filter((n) => n === "Contract: The Apiarian Phantom")).toHaveLength(1);
  });

  it("Blood and Wine is complete", () => {
    const names = all.map((q) => q.name);
    for (const name of [
      "Envoys, Wineboys", "The Beast of Toussaint", "Blood Run",
      "La Cage au Fou", "Where Children Toil, Toys Waste Away",
      "Wine is Sacred", "The Man from Cintra", "Capture the Castle",
      "The Night of Long Fangs", "Beyond Hill and Dale…", "Blood Simple",
      "What Lies Unseen", "Tesham Mutna", "Burlap is the New Stripe",
      "Pomp and Strange Circumstance", "Be It Ever So Humble…",
      "The Warble of a Smitten Knight", "Spoontaneous Profits!",
      "The Hunger Game", "Wine Wars: Belgaard", "Wine Wars: Coronata",
      "Wine Wars: Vermentino", "Wine Wars: Consorting",
      "Gwent: To Everything - Turn, Turn, Tournament!",
      "Gwent: Never Fear, Skellige's Here",
      "Goodness, Gracious, Great Balls of Granite!",
      "Fists of Fury: Toussaint", "Till Death Do You Part", "Paperchase",
      "A Portrait of the Witcher as an Old Man", "Big Feet to Fill",
      "Big Feet to Fill: The First Group",
      "Big Feet to Fill: The Second Group",
      "Big Feet to Fill: The Third Group",
      "Big Feet to Fill: The Fourth Group",
      "Big Feet to Fill: The Fifth Group",
      "Equine Phantoms", "Feet as Cold as Ice",
      "The Perks of Being a Jailbird", "The Last Exploits of Selina's Gang",
      "The Black Widow", "Applied Escapology",
      "But Other Than That, How Did You Enjoy the Play?",
      "The Toussaint Prison Experiment", "The Suffering of Young Francois",
      "Don't Take Candy from a Stranger", "What Was This About Again?",
      "The Curse of Carnarvon", "Around the World in... Eight Days",
      "Coin Doesn't Stink", "The Inconstant Gardener",
      "Waiting for Goe and Doh", "Filibert Always Pays His Debts",
      "Scavenger Hunt: Grandmaster Wolven Gear",
      "Scavenger Hunt: Grandmaster Ursine Gear",
      "Scavenger Hunt: Grandmaster Feline Gear",
      "Scavenger Hunt: Grandmaster Griffin Gear",
      "Scavenger Hunt: Grandmaster Manticore Gear",
    ]) {
      expect(names, name).toContain(name);
    }
    for (const name of [
      "Scavenger Hunt: Grandmaster Wolven Gear",
      "The Man from Cintra", "Burlap is the New Stripe",
      "There Can Be Only One",
    ]) {
      expect(names.filter((n) => n === name), name).toHaveLength(1);
    }
  });

  it("missable quests are flagged", () => {
    const missable = all.filter((q) => q.missable).map((q) => q.name);
    expect(missable.length).toBeGreaterThanOrEqual(40);
    for (const name of ["Cabaret", "Carnal Sins", "Now or Never", "Faithful Friend"]) {
      expect(missable, name).toContain(name);
    }
  });

  it("all 30 Places of Power are tracked", () => {
    const tab = questTabs.find((t) => t.id === "placesOfPower");
    expect(tab).toBeDefined();
    const stones = tab!.sections.flatMap((sec) => sec.quests);
    expect(stones).toHaveLength(30);
    expect(tab!.sections.map((sec) => sec.quests.length)).toEqual([6, 6, 2, 9, 2, 5]);
    expect(stones.filter((q) => q.missable)).toHaveLength(3);
  });

  it("no quest id is duplicated", () => {
    const ids = all.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("counts quests by type so gaps are visible", () => {
    const counts = Object.fromEntries(
      ["main", "side", "contract", "treasure", "collectible"].map((type) => [
        type,
        all.filter((q) => q.type === type).length,
      ]),
    );
    // Raise these floors as each region is rebuilt. Full game is roughly
    // 86 main, 137 side, 29 contracts, 69 treasure hunts.
    expect(counts.main).toBeGreaterThanOrEqual(88);
    expect(counts.side).toBeGreaterThanOrEqual(146);
    expect(counts.contract).toBeGreaterThanOrEqual(34);
    expect(counts.treasure).toBeGreaterThanOrEqual(81);
  });
});
