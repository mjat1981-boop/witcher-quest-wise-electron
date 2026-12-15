# Quest completeness audit (15 December 2026)

## What the app has now
- Main quests: 44
- Side quests: 108
- Witcher contracts: 27
- Treasure hunts: 40
- Info/collectible entries (bestiary, weapons, alchemy tabs): 93
- Total entries: 312, of which 219 are actual quests.

## What a complete list looks like
Reference lists count differently depending on whether sub-quests and
gear-upgrade parts are counted separately. One complete list counts
321 quests (86 main, 137 side, 29 contracts, 69 treasure hunts);
databases counting every sub-quest reach about 400.

Either way, the app is missing a lot: roughly 40 main/sub-main quests,
30 side quests, a few contracts and about 30 treasure hunts.

## Confirmed missing examples
Main: Kaer Morhen (prologue), The Incident at White Orchard,
In Ciri's Footsteps, The Nilfgaardian Connection, A Princess in Distress,
Ciri's Room, Novigrad Dreaming, Broken Flowers, Brothers In Arms,
Blindingly Obvious, Tedd Deireadh, The Final Age,
Evil's Soft First Touches, Capture the Castle.
Side: Fake Papers, Death By Fire, Thou Shalt Not Pass, A Dog's Life,
Witcher Wannabe, Blood Ties, Fencing Lessons, Honor Among Thieves,
A Deadly Plot, Little Red, The Volunteer, Gwent: Velen Players.
Contracts: Contract: The Griffin from the Highlands,
Contract: Phantom of the Trade Route, Contract: Doors Slamming Shut,
Contract: The White Lady.
Treasure hunts: Tough Luck, A Costly Mistake, Sunken Chest,
Don't Play with the Gods, A Plea Ignored, Battlefield Loot, Dowry,
and the individual gear-upgrade scavenger hunt parts.

## Duplicates and misfiles found
- Ciri's Story: The Race / Out of the Shadows / Fleeing the Bog appear
  in both Main and Side tabs.
- Deserter Gold, The Cursed Chapel and the five Grandmaster scavenger
  hunts appear twice.
- Contract: The Phantom of Eldberg appears twice; Lord of the Wood is
  listed for both Novigrad and Skellige.
- Some treasure entries are invented groupings (e.g. Hidden Witcher
  Caches, Vineyard Cellar Caches) rather than real journal quests.
- Ladies of the Wood, The Whispering Hillock, A Matter of Life and Death,
  Now or Never and The Play's the Thing are filed as side quests but are
  main-story quests.

## Recommended fix
Rebuild questData from a complete journal list, region by region:
White Orchard, Velen, Novigrad/Oxenfurt, Skellige, Kaer Morhen,
Hearts of Stone, Blood and Wine. Keep existing quest ids where the
quest already exists so saved progress survives, give new quests new
ids, and remove duplicates. Add a data test that counts quests per
type so gaps show up in future.
