// ============================================================================
// INVENTORY DATA  (structured like a Google Sheet: one row per bottle)
// Columns: name | category | subcategory | rare | in_stock | image
//
// GOOGLE SHEET HOOKUP (later): the owner will update this from her phone.
// Plan: make the sheet with the same column headers, File > Share > Publish to
// web > CSV, then in app.js replace loadInventory() with a fetch() of that CSV
// URL (parse rows into objects, convert "TRUE"/"FALSE" strings to booleans).
// Keep this file as the offline fallback. NO PRICES are stored anywhere.
// Partial stock on purpose for the demo; the full catalog comes with the full site.
// ============================================================================
window.INVENTORY = [
 {
  "name": "Blanton's Original Single Barrel",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/blantons-original-single-barrel.webp"
 },
 {
  "name": "Stagg Batch 26F",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/stagg.webp"
 },
 {
  "name": "Eagle Rare 10 Year",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/eagle-rare-10-year.webp"
 },
 {
  "name": "Colonel E.H. Taylor Small Batch",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/colonel-e-h-taylor-small-batch.webp"
 },
 {
  "name": "Weller Special Reserve",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/weller-special-reserve.webp"
 },
 {
  "name": "Old Charter Oak Century Oak",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/old-charter-oak-century-oak.webp"
 },
 {
  "name": "Woodford Reserve Master's Collection Super Seasoned Oak",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/woodford-reserve-master-s-collection-super-seasoned-oak.webp"
 },
 {
  "name": "Maker's Mark Cask Strength",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/makers-mark-cask-strength.webp"
 },
 {
  "name": "Blue Run Kentucky Straight Bourbon",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/blue-run-kentucky-straight-bourbon.webp?v=2"
 },
 {
  "name": "Russell's Reserve 10 Year",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/russells-reserve-10-year.webp"
 },
 {
  "name": "Russell's Reserve Single Barrel",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/russell-s-reserve-single-barrel.webp"
 },
 {
  "name": "Willett Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/willett-rye.webp"
 },
 {
  "name": "Michter's Single Barrel Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/michters-single-barrel-rye.webp"
 },
 {
  "name": "Angel's Envy",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/angels-envy.webp"
 },
 {
  "name": "Knob Creek 9 Year Single Barrel Reserve",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/knob-creek-9-year-single-barrel-reserve.webp"
 },
 {
  "name": "Rabbit Hole Boxergrail Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/rabbit-hole-boxergrail-rye.webp"
 },
 {
  "name": "Old Ezra 7 Year Barrel Strength",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/old-ezra-7-year-barrel-strength.webp?v=2"
 },
 {
  "name": "Noah's Mill",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/noahs-mill.webp"
 },
 {
  "name": "Jefferson's Ocean Aged at Sea",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/jefferson-s-ocean-aged-at-sea.webp"
 },
 {
  "name": "Horse Soldier Small Batch",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/horse-soldier-small-batch.webp"
 },
 {
  "name": "Legent",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/legent.webp"
 },
 {
  "name": "Baker's 7 Year",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/bakers-7-year.webp"
 },
 {
  "name": "Four Roses Single Barrel",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/four-roses-single-barrel.webp"
 },
 {
  "name": "Wild Turkey Rare Breed",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/wild-turkey-rare-breed.webp"
 },
 {
  "name": "Paul Sutton Bourbon",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": true,
  "in_stock": true,
  "image": "assets/bottles/paul-sutton-bourbon.webp?v=2"
 },
 {
  "name": "Basil Hayden",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/basil-hayden.webp"
 },
 {
  "name": "Basil Hayden 10 Year",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/basil-hayden-10-year.webp"
 },
 {
  "name": "Old Forester 86 Proof",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/old-forester-86-proof.webp"
 },
 {
  "name": "Yellowstone",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/yellowstone.webp"
 },
 {
  "name": "Johnny Drum",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/johnny-drum.webp"
 },
 {
  "name": "Very Old Barton",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/very-old-barton.webp"
 },
 {
  "name": "Ezra Brooks 99",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/ezra-brooks-99.webp"
 },
 {
  "name": "Maker's Mark",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/makers-mark.webp"
 },
 {
  "name": "Elijah Craig Small Batch",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/elijah-craig-small-batch.webp"
 },
 {
  "name": "Elijah Craig Toasted Barrel",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/elijah-craig-toasted-barrel.webp"
 },
 {
  "name": "Evan Williams Bottled-in-Bond",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/evan-williams-bottled-in-bond.webp"
 },
 {
  "name": "Evan Williams 1783",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/evan-williams-1783.webp"
 },
 {
  "name": "Jim Beam",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jim-beam.webp"
 },
 {
  "name": "Jim Beam Black",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jim-beam-black.webp"
 },
 {
  "name": "Jim Beam Double Oak",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jim-beam-double-oak.webp"
 },
 {
  "name": "Bulleit Bourbon",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/bulleit-bourbon.webp"
 },
 {
  "name": "Bulleit 10 Year",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/bulleit-10-year.webp"
 },
 {
  "name": "Wild Turkey 101",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/wild-turkey-101.webp"
 },
 {
  "name": "Larceny Small Batch",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/larceny-small-batch.webp"
 },
 {
  "name": "Four Roses Small Batch Select",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/four-roses-small-batch-select.webp"
 },
 {
  "name": "Rebel 100",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/rebel-100.webp"
 },
 {
  "name": "Green River",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/green-river.webp"
 },
 {
  "name": "Old Grand-Dad 114",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/old-grand-dad-114.webp"
 },
 {
  "name": "Heaven Hill Bottled-in-Bond",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/heaven-hill-bottled-in-bond.webp"
 },
 {
  "name": "Woodford Reserve Double Oaked",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/woodford-reserve-double-oaked.webp"
 },
 {
  "name": "Daviess County Bourbon",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/daviess-county-bourbon.webp"
 },
 {
  "name": "Wilderness Trail Small Batch",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/wilderness-trail-small-batch.webp"
 },
 {
  "name": "Blade and Bow",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/blade-and-bow.webp"
 },
 {
  "name": "Monk's Road",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/monk-s-road.webp"
 },
 {
  "name": "Pure Kentucky",
  "category": "Bourbon & Whiskey",
  "subcategory": "bourbon",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/pure-kentucky.webp"
 },
 {
  "name": "Sazerac Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/sazerac-rye.webp"
 },
 {
  "name": "Bulleit 95 Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/bulleit-95-rye.webp"
 },
 {
  "name": "Rittenhouse Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/rittenhouse-rye.webp"
 },
 {
  "name": "Knob Creek Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/knob-creek-rye.webp"
 },
 {
  "name": "Jim Beam Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jim-beam-rye.webp"
 },
 {
  "name": "Old Forester Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/old-forester-rye.webp"
 },
 {
  "name": "Wild Turkey 101 Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/wild-turkey-101-rye.webp"
 },
 {
  "name": "Boone County Small Batch Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/boone-county-small-batch-rye.webp"
 },
 {
  "name": "Basil Hayden Dark Rye",
  "category": "Bourbon & Whiskey",
  "subcategory": "rye",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/basil-hayden-dark-rye.webp"
 },
 {
  "name": "Jack Daniel's Old No. 7",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jack-daniels-old-no-7.webp"
 },
 {
  "name": "Jack Daniel's Tennessee Apple",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jack-daniels-tennessee-apple.webp"
 },
 {
  "name": "Jack Daniel's Tennessee Honey",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jack-daniel-s-tennessee-honey.webp"
 },
 {
  "name": "Jack Daniel's Tennessee Fire",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jack-daniels-tennessee-fire.webp"
 },
 {
  "name": "Jack Daniel's Tennessee Blackberry",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jack-daniel-s-tennessee-blackberry.webp"
 },
 {
  "name": "Gentleman Jack",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/gentleman-jack.webp"
 },
 {
  "name": "Crown Royal",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/crown-royal-whisky.webp"
 },
 {
  "name": "Crown Royal Regal Apple",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/crown-royal-regal-apple.webp"
 },
 {
  "name": "Crown Royal Peach",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/crown-royal-peach.webp"
 },
 {
  "name": "Seagram's 7 Crown",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/seagrams-7-crown.webp"
 },
 {
  "name": "Canadian Mist",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/canadian-mist.webp"
 },
 {
  "name": "Fireball Cinnamon Whisky",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/fireball-cinnamon-whisky.webp"
 },
 {
  "name": "Jim Beam Apple",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jim-beam-apple.webp"
 },
 {
  "name": "Jim Beam Red Stag",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jim-beam-red-stag.webp"
 },
 {
  "name": "Kessler",
  "category": "Bourbon & Whiskey",
  "subcategory": "flavored",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/kessler.webp"
 },
 {
  "name": "Patrón Silver",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/patron-silver.webp"
 },
 {
  "name": "Patrón Reposado",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/patron-reposado.webp"
 },
 {
  "name": "1800 Silver",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/1800-silver.webp"
 },
 {
  "name": "1800 Reposado",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/1800-reposado.webp"
 },
 {
  "name": "Hornitos Plata",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/hornitos-plata.webp"
 },
 {
  "name": "Espolòn Blanco",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/espolon-blanco.webp"
 },
 {
  "name": "Espolòn Reposado",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/espolon-reposado.webp"
 },
 {
  "name": "Jose Cuervo Especial Gold",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jose-cuervo-especial-gold.webp"
 },
 {
  "name": "Lunazul Blanco",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/lunazul-blanco.webp"
 },
 {
  "name": "Tres Generaciones",
  "category": "Tequila",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/tres-generaciones.webp"
 },
 {
  "name": "Svedka",
  "category": "Vodka",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/svedka.webp"
 },
 {
  "name": "New Amsterdam",
  "category": "Vodka",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/new-amsterdam.webp"
 },
 {
  "name": "New Amsterdam Pink Whitney",
  "category": "Vodka",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/new-amsterdam-pink-whitney.webp"
 },
 {
  "name": "Smirnoff",
  "category": "Vodka",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/smirnoff.webp"
 },
 {
  "name": "Grey Goose",
  "category": "Vodka",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/grey-goose.webp"
 },
 {
  "name": "Burnett's",
  "category": "Vodka",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/burnetts.webp"
 },
 {
  "name": "Tanqueray",
  "category": "Gin",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/tanqueray.webp"
 },
 {
  "name": "Seagram's Extra Dry Gin",
  "category": "Gin",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/seagrams-extra-dry-gin.webp"
 },
 {
  "name": "New Amsterdam Gin",
  "category": "Gin",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/new-amsterdam-gin.webp"
 },
 {
  "name": "Malibu Coconut Rum",
  "category": "Rum",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/malibu-coconut-rum.webp"
 },
 {
  "name": "Martini & Rossi Rosso Vermouth",
  "category": "Wine",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/martini-rossi-rosso-vermouth.webp"
 },
 {
  "name": "Yellow Tail Chardonnay",
  "category": "Wine",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/yellow-tail-chardonnay.webp"
 },
 {
  "name": "Arbor Mist",
  "category": "Wine",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/arbor-mist.webp"
 },
 {
  "name": "Carlo Rossi",
  "category": "Wine",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/carlo-rossi.webp"
 },
 {
  "name": "Riunite Lambrusco",
  "category": "Wine",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/riunite-lambrusco.webp"
 },
 {
  "name": "Bota Box Sauvignon Blanc",
  "category": "Wine",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/bota-box.webp"
 },
 {
  "name": "Jacob's Creek",
  "category": "Wine",
  "subcategory": "",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jacobs-creek.webp"
 },
 {
  "name": "Hennessy VS",
  "category": "Other",
  "subcategory": "cognac",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/hennessy-vs.webp"
 },
 {
  "name": "Jägermeister",
  "category": "Other",
  "subcategory": "liqueur",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/jagermeister.webp"
 },
 {
  "name": "Southern Comfort",
  "category": "Other",
  "subcategory": "liqueur",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/southern-comfort.webp"
 },
 {
  "name": "Paul Masson Apple Brandy",
  "category": "Other",
  "subcategory": "brandy",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/paul-masson-apple-brandy.webp"
 },
 {
  "name": "DeKuyper Melon",
  "category": "Other",
  "subcategory": "liqueur",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/dekuyper-melon.webp"
 },
 {
  "name": "Pama Pomegranate Liqueur",
  "category": "Other",
  "subcategory": "liqueur",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/pama-pomegranate-liqueur.webp"
 },
 {
  "name": "Ole Smoky Apple Pie Moonshine",
  "category": "Other",
  "subcategory": "moonshine",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/ole-smoky-apple-pie-moonshine.webp"
 },
 {
  "name": "Ole Smoky Original Moonshine",
  "category": "Other",
  "subcategory": "moonshine",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/ole-smoky-original-moonshine.webp"
 },
 {
  "name": "Midnight Moon Apple Pie",
  "category": "Other",
  "subcategory": "moonshine",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/midnight-moon-apple-pie.webp"
 },
 {
  "name": "Midnight Moon Cherry",
  "category": "Other",
  "subcategory": "moonshine",
  "rare": false,
  "in_stock": true,
  "image": "assets/bottles/midnight-moon-cherry.webp"
 }
];
