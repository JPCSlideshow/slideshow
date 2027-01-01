/* ============================================================================================
   STORE LIST for the slideshow.  Edit this file on GitHub (pencil icon), then "Commit changes".
   Screens pick up changes by themselves within about 15 minutes. No version change needed.

   menu: true   = the store gets the category menu (JPC Jewellery, Promotions, Cellphones, ...)
   menu: false  = the store shows JPC jewellery only

   TO ADD A STORE: copy any line, change the link name (before the colon, lowercase, no spaces),
   the name and the code. Its link is then  https://jpcslideshow.github.io/slideshow/#linkname
   Keep the quotes, the commas at the end of each line, and the { } exactly as they are.
   ============================================================================================ */

// true = every store gets the category menu (overrides the menu: false lines below)
window.SLIDESHOW_MENU_FOR_ALL = false;
window.SLIDESHOW_GOATCOUNTER = "jpcslideshow";

// BLACK FRIDAY: the "Black Friday Weekend Loading" slide shows from now until the end time.
// The full Black Friday theme switches on and off by itself at start and end (South African time, +02:00).
// on: false = never show it. To run it longer, change the end date. Screens check every minute.
window.SLIDESHOW_THEME = {
  name:  "blackfriday",
  on:    true,
  dates: "27 - 29 November 2026",
  every: 5,   // show the "Black Friday Weekend Loading" slide after every 5 items
  // line under the price on jewellery screens (<b> = bold). Set to "" to hide it.
  offer: "Get <b>20% OFF</b> and <b>FREE shipping</b> on all online <b>jewellery.</b>",
  start: "2026-11-27T00:00:00+02:00",   // Friday 27 Nov, midnight
  end:   "2026-11-30T00:00:00+02:00"    // runs to the end of Sunday 29 Nov
};

// JEWELLERY STYLE: "luxury" = the dark & gold look of the new website jewellery page, "classic" = the old look.
// Only the JPC jewellery slides change; the other categories keep their normal look.
// This line is for all stores. To give one store a different style, add  style: "luxury"  to its line below.
window.SLIDESHOW_JEWELLERY_STYLE = "luxury";
window.SLIDESHOW_LUXURY = {
  tagline: "A Little Luxury. A Lot to Love.",   // line under the price ("" = hide)
  every:   6,                                   // brand slide after every 6 items (0 = never)
  kicker:  "Our Collection",
  title:   "Jewellery",
  text:    "Discover beautiful gold, diamonds and jewellery worth falling for. From timeless classics to statement pieces, find something special at a price you'll love.",
  cta:     "Shop online at cashconverters.co.za"
};

// "WE BUY GOLD" SLIDES: shown between the products on every slideshow, after every 7 items.
// The 3 messages below take turns. look: "ad" = Cash Converters gold ad look, "luxury" = dark & gold jewellery look,
// "auto" = luxury look on jewellery screens (when the luxury style is on), ad look on the other categories.
// <em>word</em> = yellow highlight box, <b>word</b> = bold. on: false = hide them.
window.SLIDESHOW_GOLD = {
  on:      true,
  every:   7,
  look:    "auto",
  kicker:  "We buy gold",
  scrap:   "Even scrap &amp; broken gold welcome.",
  ask:     "Ask our <b>friendly staff</b> for more information.",
  tagline: "Make Life Happen.",
  photos:  ["gold-1.jpg", "gold-2.jpg", "gold-3.jpg", "gold-4.jpg", "gold-5.jpg"],   // pictures take turns; add or swap files here
  ads: [
    { pre: "Convert your", hi: "<b>gold jewellery</b>", post: "to cash.",        sub: "Top prices paid. <em>All jewellery</em> welcome." },
    { pre: "<b>Cash out</b> your", hi: "<em>gold jewellery</em>", post: "today", sub: "for a <b>great price.</b>" },
    { pre: "Turn your",    hi: "<b>jewellery</b>",      post: "into <em>cash.</em>", sub: "<b>Visit us</b> today." },
    // Payflex: always the ad look (look: "ad"); badge = big text shown instead of a photo; kicker/scrap/ask here replace the gold wording above
    { look: "ad", kicker: "Shop now, pay later", pre: "We now offer", hi: "<em>Payflex!</em>", post: "",
      sub: "Enjoy a <b>0% interest</b> payment plan spread over <b>6 weeks or 3 paydays.</b>",
      scrap: "In store and online.", badge: "0%<small>interest</small>" },
    // Picture ads: shown whole. screens: "all", "jewellery" or "other" (category screens only)
    // "A moment worth gold" proposal ad, only on the jewellery screens
    { screens: "jewellery", image: "proposal.jpg" },
    // "Make every entrance golden" ad, only on the jewellery screens.
    // bands: false = the picture already has its own "Make Life Happen" band and logo, so none are added
    { screens: "jewellery", image: "golden.jpg", bands: false },
    // "Big plans for 2027?" New Year ad, on all screens (jewellery and categories); has its own band and logo
    { screens: "all", image: "newyear2027.jpg", bands: false }
  ]
};

window.SLIDESHOW_STORES = {
  aerocentre:         { name: "Aero Centre",          code: "AEC", menu: false },
  andersonstreet:     { name: "Anderson Street",      code: "ADS", menu: false },
  arbourcrossing:     { name: "Arbour Crossing",      code: "ARC", menu: false },
  arcadia:            { name: "Arcadia",              code: "ACA", menu: false, style: "luxury" },
  balfour:            { name: "Balfour Mall",         code: "BFM", menu: false, style: "luxury" },
  bedworthpark:       { name: "Bedworth Park",        code: "BDW", menu: false },
  bellville:          { name: "Bellville",            code: "BEL", menu: false },
  benoni:             { name: "Benoni",               code: "BNN", menu: false },
  berea:              { name: "Berea",                code: "BER", menu: false },
  blackheath:         { name: "Blackheath",           code: "BKH", menu: false },
  blairgowrie:        { name: "Blairgowrie",          code: "BGW", menu: false },
  bluvalley:          { name: "Blu Valley",           code: "BVM", menu: false },
  bluehills:          { name: "Blue Hills",           code: "BLH", menu: false },
  bpihouse:           { name: "BPI House",            code: "BPI", menu: false },
  brackenfellhyper:   { name: "Brackenfell Hyper",    code: "BRH", menu: false },
  bronkies:           { name: "Bronkhorstspruit",     code: "BHS", menu: true, style: "luxury" },
  capegate:           { name: "Cape Gate",            code: "CPG", menu: false },
  carnival:           { name: "Carnival",             code: "MAC", menu: true, style: "luxury" },
  centurion:          { name: "Centurion",            code: "CTR", menu: false },
  claremont:          { name: "Claremont",            code: "CLM", menu: false, style: "luxury" },
  comarocrossing:     { name: "Comaro Crossing",      code: "CCR", menu: false },
  craighall:          { name: "Craighall Park",       code: "CHP", menu: true, style: "luxury" },
  elginmall:          { name: "Elgin Mall",           code: "EGM", menu: false },
  ervm:               { name: "ERVM",                 code: "ERV", menu: false },
  eyethu:             { name: "Eyethu",               code: "ETU", menu: false, style: "luxury" },
  ferndaleonrepublic: { name: "Ferndale on Republic", code: "FON", menu: false },
  fourways:           { name: "Fourways",             code: "FWS", menu: false },
  george:             { name: "George",               code: "GEO", menu: false },
  giftacres:          { name: "Gift Acres",           code: "GFA", menu: false },
  glenvillage:        { name: "Glen Village",         code: "GLV", menu: false },
  greenstone:         { name: "Greenstone",           code: "GRS", menu: false },
  greyville:          { name: "Greyville",            code: "GVL", menu: false },
  hermanus:           { name: "Hermanus",             code: "HER", menu: false },
  hillfox:            { name: "Hillfox",              code: "HFX", menu: true },
  honeycrest:         { name: "Honey Crest",          code: "HCT", menu: false },
  karenpark:          { name: "Karen Park",           code: "KRP", menu: false },
  kemptonpark:        { name: "Kempton Park",         code: "KTP", menu: false },
  kensington:         { name: "Kensington",           code: "KEN", menu: false },
  keywest:            { name: "Key West",             code: "KEY", menu: false, style: "luxury" },
  kuilsriver:         { name: "Kuils River",          code: "KRV", menu: false },
  lemontree:          { name: "Lemon Tree",           code: "LMT", menu: false, style: "luxury" },
  malcomesspark:      { name: "Malcomess Park",       code: "MCP", menu: false },
  mallatreds:         { name: "Mall @ Reds",          code: "MAR", menu: false },
  mayville:           { name: "Mayville",             code: "MYV", menu: false },
  meadowdale:         { name: "Meadowdale",           code: "MMM", menu: false },
  melville:           { name: "Melville",             code: "MVL", menu: false },
  menlyn:             { name: "Menlyn",               code: "MRP", menu: false },
  middelburg:         { name: "Middelburg",           code: "MDB", menu: false },
  midrandmall:        { name: "Midrand Mall",         code: "MRM", menu: false },
  midwaysmall:        { name: "Midways Mall",         code: "MWM", menu: false },
  montague:           { name: "Montague",             code: "MGD", menu: false, style: "luxury" },
  montana:            { name: "Montana",              code: "MNT", menu: false },
  moreleta:           { name: "Moreleta",             code: "MLS", menu: false },
  morningglen:        { name: "Morning Glen",         code: "MGL", menu: true },
  nelspruit:          { name: "Nelspruit",            code: "NSP", menu: false },
  newcastle:          { name: "Newcastle",            code: "NWC", menu: false },
  ninapark:           { name: "Nina Park",            code: "NPK", menu: false },
  northgate:          { name: "Northgate",            code: "NTG", menu: false },
  norwood:            { name: "Norwood",              code: "NRM", menu: false },
  oakdale:            { name: "Oakdale",              code: "OKD", menu: false },
  ottery:             { name: "Ottery",               code: "OTT", menu: false },
  oxfordvillage:      { name: "Oxford Village",       code: "OXF", menu: false },
  paarl:              { name: "Paarl",                code: "PRL", menu: false },
  panorama:           { name: "Panorama",             code: "PNR", menu: false },
  parkdeneboulevard:  { name: "Parkdene Boulevard",   code: "PDB", menu: false, style: "luxury" },
  parkmore:           { name: "Parkmore",             code: "PMR", menu: true, style: "luxury" },
  parow:              { name: "Parow",                code: "PRW", menu: false },
  phalaborwa:         { name: "Phalaborwa",           code: "PHM", menu: false },
  pietermaritzburg:   { name: "Pietermaritzburg",     code: "PMB", menu: false },
  pinetown:           { name: "Pinetown",             code: "PTW", menu: false },
  platinumsquare:     { name: "Platinum Square",      code: "PLA", menu: false },
  president:          { name: "President",            code: "PRS", menu: false },
  promenade:          { name: "Promenade",            code: "PRM", menu: false },
  queenswood:         { name: "Queenswood",           code: "QWD", menu: true, style: "luxury" },
  randburg:           { name: "Randburg",             code: "RDB", menu: false },
  randburgsquare:     { name: "Randburg Square",      code: "RBS", menu: false },
  redruthvillage:     { name: "Redruth Village",      code: "RRV", menu: false, style: "luxury" },
  richardsbay:        { name: "Richards Bay",         code: "RBY", menu: false },
  rietfontein:        { name: "Rietfontein",          code: "RFN", menu: false },
  silverton:          { name: "Silverton",            code: "SVT", menu: false },
  somersetwest:       { name: "Somerset West",        code: "SSW", menu: true },
  southgate:          { name: "Southgate",            code: "STG", menu: false },
  springsmall:        { name: "Springs Mall",         code: "SPR", menu: false },
  sunninghill:        { name: "Sunninghill",          code: "SNH", menu: false },
  tableview:          { name: "Table View",           code: "TBV", menu: false },
  threerivers:        { name: "Three Rivers",         code: "TRV", menu: true, style: "luxury" },
  tokai:              { name: "Tokai",                code: "TKI", menu: false },
  victorypark:        { name: "Victory Park",         code: "VPK", menu: false },
  villageathorizon:   { name: "Village@Horizon",      code: "VAH", menu: false },
  vincent:            { name: "Vincent",              code: "VIN", menu: false },  
  vikingpark:          { name: "Viking Park",         code: "VKP", menu: false },
  vornavalley:        { name: "Vorna Valley",         code: "VNV", menu: false, style: "luxury" },
  walmerpark:         { name: "Walmer Park",          code: "SRS", menu: false },
  waterfallridge:     { name: "Waterfall Ridge",      code: "WFR", menu: false },
  waterkloof:         { name: "Waterkloof",           code: "WKR", menu: true },
  welkom:             { name: "Welkom",               code: "WLK", menu: true },
  whiteriver:         { name: "White River",          code: "WHR", menu: false },
  wierdapark:         { name: "Wierda Park",          code: "WDP", menu: false },
  witbank:            { name: "Witbank",              code: "WBK", menu: true },
  woodmead:           { name: "Woodmead",             code: "WMD", menu: false },
  worcester:          { name: "Worcester",            code: "WOR", menu: true, style: "luxury" },
  wynberg:            { name: "Wynberg",              code: "WBG", menu: false, style: "luxury" }
};
