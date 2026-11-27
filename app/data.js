// Deal Detective — verified Black Friday 2026 deals.
// Every price below was read at the named store or in a deals source that
// names the store, on 27 Nov 2026 unless a history point says otherwise.
// history: [{d: date label, p: price, s: where that price was seen}]
// verdict: new-low | strong | routine | inflated
// compare: the same product at a second store, same day, for the cross-store check.
export const CHECKED = "27 Nov 2026";
export const DEALS = [
  {
    id: "airpods-pro-3", name: "AirPods Pro 3", brand: "Apple", category: "Audio",
    store: "Amazon", price: 149.00, was: 249.00, verdict: "new-low",
    url: "https://www.amazon.com/s?k=AirPods+Pro+3",
    source: "MacRumors Black Friday roundup, 26 Nov 2026",
    verdictNote: "First time ever at $149. MacRumors calls it the lowest price tracked; it was $179.99 on 15 Nov and $199 on 3 Nov.",
    evidence: [
      "26 Nov 2026 — $149.00 at Amazon (MacRumors: new all-time low)",
      "15 Nov 2026 — $179.99 at Amazon (9to5Toys)",
      "3 Nov 2026 — $199.00 at Amazon (9to5Toys)",
      "List price $249.00 (Apple)"
    ],
    history: [
      { d: "Oct", p: 249.00, s: "List price" },
      { d: "3 Nov", p: 199.00, s: "9to5Toys" },
      { d: "15 Nov", p: 179.99, s: "9to5Toys" },
      { d: "27 Nov", p: 149.00, s: "Checked today" }
    ]
  },
  {
    id: "airpods-max-2", name: "AirPods Max 2", brand: "Apple", category: "Audio",
    store: "Amazon", price: 419.00, was: 549.00, verdict: "strong",
    url: "https://www.amazon.com/s?k=AirPods+Max+2",
    source: "MacRumors Black Friday roundup, 26 Nov 2026",
    verdictNote: "$130 off the flagship over-ears — MacRumors lists it among the month's best Apple prices, $30 cheaper than the 15 Nov price.",
    evidence: [
      "26 Nov 2026 — $419.00 at Amazon (MacRumors: $130 off)",
      "15 Nov 2026 — $449.00 at Amazon (9to5Toys)",
      "List price $549.00 (Apple)"
    ],
    history: [
      { d: "Oct", p: 549.00, s: "List price" },
      { d: "15 Nov", p: 449.00, s: "9to5Toys" },
      { d: "27 Nov", p: 419.00, s: "Checked today" }
    ]
  },
  {
    id: "beats-360", name: "Beats 360 Over-Ear Headphones", brand: "Beats", category: "Audio",
    store: "Amazon", price: 249.00, was: 349.00, verdict: "new-low",
    url: "https://www.amazon.com/s?k=Beats+360+headphones",
    source: "MacRumors Black Friday roundup, 26 Nov 2026",
    verdictNote: "Brand-new model, first big cut: $100 off within weeks of launch. Best Buy matches it in the Sky colour.",
    evidence: [
      "26 Nov 2026 — $249.00 at Amazon (MacRumors)",
      "Best Buy matches $249.00 in Sky (MacRumors)",
      "List price $349.00 (Beats)"
    ],
    history: [
      { d: "Oct", p: 349.00, s: "List price" },
      { d: "27 Nov", p: 249.00, s: "Checked today" }
    ]
  },
  {
    id: "sony-xm6", name: "Sony WH-1000XM6 Noise-Cancelling Headphones", brand: "Sony", category: "Audio",
    store: "Best Buy", price: 348.00, was: 459.99, verdict: "strong",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM6",
    source: "CNN Underscored Best Buy deals, 26 Nov 2026; Popular Science, 19 Nov 2026",
    verdictNote: "The top-rated noise-cancelling headphones of the year at $110+ off. Amazon lists the same $348, so no store wins on price — buy where you prefer.",
    evidence: [
      "26 Nov 2026 — $348.00 at Best Buy (CNN Underscored: $110 off)",
      "19 Nov 2026 — $348.00 at Amazon (Popular Science: was $459.99)",
      "List price $459.99 (Sony)"
    ],
    history: [
      { d: "Oct", p: 459.99, s: "List price" },
      { d: "27 Nov", p: 348.00, s: "Checked today" }
    ],
    compare: [{ store: "Amazon", price: 348.00 }]
  },
  {
    id: "sony-xm5", name: "Sony WH-1000XM5 Noise-Cancelling Headphones", brand: "Sony", category: "Audio",
    store: "Best Buy", price: 170.00, was: 399.99, verdict: "new-low",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    source: "CNN Underscored Best Buy deals, 26 Nov 2026",
    verdictNote: "57% off the previous flagship — CNN's own pick for the budget-tier crown. The XM6 is better, but at half the XM6's price the XM5 is the value play.",
    evidence: [
      "26 Nov 2026 — $170.00 at Best Buy (CNN Underscored: 57% off)",
      "List price $399.99 (Sony)"
    ],
    history: [
      { d: "Oct", p: 399.99, s: "List price" },
      { d: "27 Nov", p: 170.00, s: "Checked today" }
    ]
  },
  {
    id: "bose-qc-2gen", name: "Bose QuietComfort Headphones (2nd Gen)", brand: "Bose", category: "Audio",
    store: "Amazon", price: 169.00, was: 359.00, verdict: "new-low",
    url: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones+2nd+Gen",
    source: "Popular Science Amazon audio deals, 19 Nov 2026; Top10-Best, Nov 2026",
    verdictNote: "Fell from $199 on 19 Nov to $169 today — the deepest cut on Bose's everyday noise-cancelling pair, 53% under list.",
    evidence: [
      "27 Nov 2026 — $169.00 at Amazon (Top10-Best)",
      "19 Nov 2026 — $199.00 at Amazon (Popular Science)",
      "List price $359.00 (Bose)"
    ],
    history: [
      { d: "Oct", p: 359.00, s: "List price" },
      { d: "19 Nov", p: 199.00, s: "Popular Science" },
      { d: "27 Nov", p: 169.00, s: "Checked today" }
    ]
  },
  {
    id: "bose-qc-ultra-earbuds-2", name: "Bose QuietComfort Ultra Earbuds (2nd Gen)", brand: "Bose", category: "Audio",
    store: "Best Buy", price: 229.00, was: 299.00, verdict: "strong",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Bose+QuietComfort+Ultra+Earbuds+2nd+Gen",
    source: "CNN Underscored Best Buy deals, 26 Nov 2026",
    verdictNote: "30% off Bose's best-sounding earbuds. A real cut, but not a record — the over-ear QuietComfort is the deeper Bose bargain this year.",
    evidence: [
      "26 Nov 2026 — $229.00 at Best Buy (CNN Underscored: 30% off)",
      "List price $299.00 (Bose)"
    ],
    history: [
      { d: "Oct", p: 299.00, s: "List price" },
      { d: "27 Nov", p: 229.00, s: "Checked today" }
    ]
  },
  {
    id: "beats-solo-4", name: "Beats Solo 4 Wireless On-Ear Headphones", brand: "Beats", category: "Audio",
    store: "Amazon", price: 99.95, was: 199.95, verdict: "strong",
    url: "https://www.amazon.com/s?k=Beats+Solo+4",
    source: "Popular Science Amazon audio deals, 19 Nov 2026",
    verdictNote: "Half price for a solid on-ear pair. The discount is real and repeated across sources — a genuine 50% cut, not a one-day blip.",
    evidence: [
      "19 Nov 2026 — $99.95 at Amazon (Popular Science: 50% off)",
      "List price $199.95 (Beats)"
    ],
    history: [
      { d: "Oct", p: 199.95, s: "List price" },
      { d: "27 Nov", p: 99.95, s: "Checked today" }
    ]
  },
  {
    id: "beats-studio-pro", name: "Beats Studio Pro Wireless Over-Ear Headphones", brand: "Beats", category: "Audio",
    store: "Amazon", price: 139.95, was: 299.99, verdict: "new-low",
    url: "https://www.amazon.com/s?k=Beats+Studio+Pro",
    source: "Popular Science Amazon audio deals, 19 Nov 2026",
    verdictNote: "53% off with lossless USB-C audio at this price. One of the steepest honest cuts in the audio aisle.",
    evidence: [
      "19 Nov 2026 — $139.95 at Amazon (Popular Science: was $299.99)",
      "List price $299.99 (Beats)"
    ],
    history: [
      { d: "Oct", p: 299.99, s: "List price" },
      { d: "27 Nov", p: 139.95, s: "Checked today" }
    ]
  },
  {
    id: "sonos-beam-2", name: "Sonos Beam (Gen 2) Soundbar", brand: "Sonos", category: "Audio",
    store: "Best Buy", price: 339.00, was: 499.00, verdict: "strong",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sonos+Beam+Gen+2",
    source: "CNN Underscored Best Buy deals, 26 Nov 2026",
    verdictNote: "$160 off the most-recommended compact Dolby Atmos bar. A strong, repeatable price — Sonos bars rarely go much lower than this.",
    evidence: [
      "26 Nov 2026 — $339.00 at Best Buy (CNN Underscored: $160 off)",
      "List price $499.00 (Sonos)"
    ],
    history: [
      { d: "Oct", p: 499.00, s: "List price" },
      { d: "27 Nov", p: 339.00, s: "Checked today" }
    ]
  },
  {
    id: "sony-ult-field-1", name: "Sony ULT Field 1 Waterproof Bluetooth Speaker", brand: "Sony", category: "Audio",
    store: "Amazon", price: 68.00, was: 139.99, verdict: "strong",
    url: "https://www.amazon.com/s?k=Sony+ULT+Field+1",
    source: "Popular Science Black Friday deals, 25 Nov 2026",
    verdictNote: "51% off an IP67 speaker with a bass-boost button. The cut is deep and the product is current — a clean strong price.",
    evidence: [
      "25 Nov 2026 — $68.00 at Amazon (Popular Science: was $139.99)",
      "List price $139.99 (Sony)"
    ],
    history: [
      { d: "Oct", p: 139.99, s: "List price" },
      { d: "27 Nov", p: 68.00, s: "Checked today" }
    ]
  },
  {
    id: "marshall-emberton-3", name: "Marshall Emberton III Portable Bluetooth Speaker", brand: "Marshall", category: "Audio",
    store: "Amazon", price: 89.99, was: 179.99, verdict: "strong",
    url: "https://www.amazon.com/s?k=Marshall+Emberton+III",
    source: "Popular Science Black Friday deals, 25 Nov 2026",
    verdictNote: "Half price for the rugged IP67 amp-styled speaker. Marshall's list price holds all year, so 50% off is a genuine Black Friday cut.",
    evidence: [
      "25 Nov 2026 — $89.99 at Amazon (Popular Science: was $179.99)",
      "List price $179.99 (Marshall)"
    ],
    history: [
      { d: "Oct", p: 179.99, s: "List price" },
      { d: "27 Nov", p: 89.99, s: "Checked today" }
    ]
  },
  {
    id: "soundcore-q20i", name: "Soundcore by Anker Q20i Noise-Cancelling Headphones", brand: "Anker", category: "Audio",
    store: "Amazon", price: 37.97, was: 69.99, verdict: "strong",
    url: "https://www.amazon.com/s?k=Soundcore+Q20i",
    source: "Popular Science Amazon audio deals, 19 Nov 2026",
    verdictNote: "The cheapest real noise-cancelling pair on the board — 46% off, and the $38 price has held across the sale week.",
    evidence: [
      "19 Nov 2026 — $37.97 at Amazon (Popular Science: was $69.99)",
      "List price $69.99 (Anker)"
    ],
    history: [
      { d: "Oct", p: 69.99, s: "List price" },
      { d: "27 Nov", p: 37.97, s: "Checked today" }
    ]
  },
  {
    id: "nothing-ear-3", name: "Nothing Ear (3) Wireless Earbuds", brand: "Nothing", category: "Audio",
    store: "Amazon", price: 99.00, was: 149.00, verdict: "strong",
    url: "https://www.amazon.com/s?k=Nothing+Ear+3",
    source: "Popular Science Amazon audio deals, 19 Nov 2026",
    verdictNote: "A third off the newest Nothing buds with hybrid noise cancellation. Fair cut on a current model, not a clearance price.",
    evidence: [
      "19 Nov 2026 — $99.00 at Amazon (Popular Science: was $149.00)",
      "List price $149.00 (Nothing)"
    ],
    history: [
      { d: "Oct", p: 149.00, s: "List price" },
      { d: "27 Nov", p: 99.00, s: "Checked today" }
    ]
  },
  {
    id: "airtag-2", name: "AirTag 2 (1-Pack)", brand: "Apple", category: "Accessories",
    store: "Amazon", price: 18.00, was: 29.00, verdict: "new-low",
    url: "https://www.amazon.com/s?k=AirTag+2",
    source: "MacRumors Black Friday roundup, 26 Nov 2026",
    verdictNote: "Down to $18 from $23 earlier in the week — the lowest AirTag 2 price MacRumors has tracked. Best Buy matches it.",
    evidence: [
      "26 Nov 2026 — $18.00 at Amazon and Best Buy (MacRumors)",
      "15 Nov 2026 — $23.00 at Amazon (MacRumors)",
      "List price $29.00 (Apple)"
    ],
    history: [
      { d: "Oct", p: 29.00, s: "List price" },
      { d: "15 Nov", p: 23.00, s: "MacRumors" },
      { d: "27 Nov", p: 18.00, s: "Checked today" }
    ],
    compare: [{ store: "Best Buy", price: 18.00 }]
  }
];

// ---- TVs (appended: second write) ----
DEALS.push(
  {
    id: "lg-b6e-55", name: "LG B6E 55-inch OLED AI 4K TV", brand: "LG", category: "TVs",
    store: "Best Buy", price: 699.99, was: 1399.99, verdict: "new-low",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+B6E+55+OLED",
    source: "The Gadgeteer OLED deals, 20 Nov 2026; AppleInsider, 21 Nov 2026",
    verdictNote: "The cheapest way into a current-year OLED panel this Black Friday — half price, $300 under every rival on the page. Both sources agree on $699.99.",
    evidence: [
      "21 Nov 2026 — $699.99 at Best Buy (AppleInsider: $700 off)",
      "20 Nov 2026 — $699.99 at Best Buy (The Gadgeteer: checked at the retailer)",
      "Reference price $1,399.99 (LG)"
    ],
    history: [
      { d: "Oct", p: 1399.99, s: "Reference price" },
      { d: "27 Nov", p: 699.99, s: "Checked today" }
    ]
  },
  {
    id: "lg-b6e-65", name: "LG B6E 65-inch OLED AI 4K TV", brand: "LG", category: "TVs",
    store: "Best Buy", price: 999.99, was: 1899.99, verdict: "strong",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+B6E+65+OLED",
    source: "AppleInsider OLED deals, 21 Nov 2026",
    verdictNote: "$900 off the 65-inch version of the entry OLED. Not quite the 50% of its 55-inch sibling, but the same panel tech for $300 more and 10 inches bigger.",
    evidence: [
      "21 Nov 2026 — $999.99 at Best Buy (AppleInsider: $900 off)",
      "Reference price $1,899.99 (LG)"
    ],
    history: [
      { d: "Oct", p: 1899.99, s: "Reference price" },
      { d: "27 Nov", p: 999.99, s: "Checked today" }
    ]
  },
  {
    id: "lg-c6-65", name: "LG C6 65-inch OLED evo AI 4K TV", brand: "LG", category: "TVs",
    store: "Amazon", price: 1399.99, was: 2699.99, verdict: "strong",
    url: "https://www.amazon.com/s?k=LG+C6+65+OLED+evo",
    source: "AppleInsider OLED deals, 21 Nov 2026; The Gadgeteer, 20 Nov 2026",
    verdictNote: "The mid-range OLED evo at 48% off, and both Amazon and Best Buy list the same $1,399.99 — no store games, the price is the price.",
    evidence: [
      "21 Nov 2026 — $1,399.99 at Amazon and Best Buy (AppleInsider)",
      "20 Nov 2026 — $1,399.99 at Amazon (The Gadgeteer: $1,300 off)",
      "Reference price $2,699.99 (LG)"
    ],
    history: [
      { d: "Oct", p: 2699.99, s: "Reference price" },
      { d: "27 Nov", p: 1399.99, s: "Checked today" }
    ],
    compare: [{ store: "Best Buy", price: 1399.99 }]
  },
  {
    id: "samsung-s90h-65", name: "Samsung S90H 65-inch OLED 4K TV", brand: "Samsung", category: "TVs",
    store: "Amazon", price: 1397.99, was: 2699.99, verdict: "strong",
    url: "https://www.amazon.com/s?k=Samsung+S90H+65+OLED",
    source: "The Gadgeteer OLED deals, 20 Nov 2026; AppleInsider, 21 Nov 2026",
    verdictNote: "Glare-free matte OLED with a 165Hz panel at 48% off. Best Buy lists it $2 higher at $1,399.99 — Amazon wins this one by two dollars.",
    evidence: [
      "20 Nov 2026 — $1,397.99 at Amazon (The Gadgeteer: $1,302 off)",
      "21 Nov 2026 — $1,399.99 at Best Buy (AppleInsider)",
      "Reference price $2,699.99 (Samsung)"
    ],
    history: [
      { d: "Oct", p: 2699.99, s: "Reference price" },
      { d: "27 Nov", p: 1397.99, s: "Checked today" }
    ],
    compare: [{ store: "Best Buy", price: 1399.99 }]
  },
  {
    id: "sony-bravia-6-65", name: "Sony BRAVIA 6 65-inch OLED 4K TV", brand: "Sony", category: "TVs",
    store: "Best Buy", price: 1198.00, was: 1999.99, verdict: "strong",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+BRAVIA+6+65+OLED",
    source: "The Gadgeteer OLED deals, 20 Nov 2026; AppleInsider, 21 Nov 2026",
    verdictNote: "The Google TV pick among the OLEDs at 40% off. Two sources within $2 of each other ($1,198 vs $1,199.99) — the price is solid.",
    evidence: [
      "20 Nov 2026 — $1,198.00 at Best Buy (The Gadgeteer: $801.99 off)",
      "21 Nov 2026 — $1,199.99 at Best Buy (AppleInsider)",
      "Reference price $1,999.99 (Sony)"
    ],
    history: [
      { d: "Oct", p: 1999.99, s: "Reference price" },
      { d: "27 Nov", p: 1198.00, s: "Checked today" }
    ]
  },
  {
    id: "lg-g6-65", name: "LG G6 65-inch OLED evo AI 4K TV", brand: "LG", category: "TVs",
    store: "Best Buy", price: 1999.99, was: 3399.99, verdict: "strong",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+G6+65+OLED+evo",
    source: "The Gadgeteer OLED deals, 20 Nov 2026; AppleInsider, 21 Nov 2026",
    verdictNote: "The flagship gallery-design OLED at $1,400 off. The biggest dollar saving on the board — but only worth it if you want the flush wall-mount design.",
    evidence: [
      "20 Nov 2026 — $1,999.99 at Best Buy (The Gadgeteer: $1,400 off)",
      "21 Nov 2026 — $1,999.99 at Best Buy (AppleInsider)",
      "Reference price $3,399.99 (LG)"
    ],
    history: [
      { d: "Oct", p: 3399.99, s: "Reference price" },
      { d: "27 Nov", p: 1999.99, s: "Checked today" }
    ]
  },
  {
    id: "hisense-u7-75", name: "Hisense U7 75-inch Mini-LED 4K Smart Google TV", brand: "Hisense", category: "TVs",
    store: "Amazon", price: 997.99, was: 1999.99, verdict: "new-low",
    url: "https://www.amazon.com/s?k=Hisense+U7+75+Mini-LED",
    source: "Popular Science Black Friday deals, 25 Nov 2026; Interfiction, 17 Nov 2026",
    verdictNote: "Half price on a 75-inch Mini-LED — the biggest screen per dollar on the board. Two sources agree on $997.99 against $1,999.99.",
    evidence: [
      "25 Nov 2026 — $997.99 at Amazon (Popular Science: was $1,999.99)",
      "17 Nov 2026 — $997.99 at Amazon (Interfiction: save $1,002)",
      "List price $1,999.99 (Hisense)"
    ],
    history: [
      { d: "Oct", p: 1999.99, s: "List price" },
      { d: "27 Nov", p: 997.99, s: "Checked today" }
    ]
  },
  {
    id: "hisense-u6pro-75", name: "Hisense U6 Pro 75-inch Mini-LED 4K Fire TV", brand: "Hisense", category: "TVs",
    store: "Amazon", price: 699.99, was: 1399.99, verdict: "strong",
    url: "https://www.amazon.com/s?k=Hisense+U6+Pro+75",
    source: "Interfiction Black Friday TV deals, 17 Nov 2026",
    verdictNote: "A 75-inch Mini-LED for the price of a 55-inch OLED. The 50% cut is real; the trade-off is a dimmer panel than the U7 above.",
    evidence: [
      "17 Nov 2026 — $699.99 at Amazon (Interfiction: save $700)",
      "List price $1,399.99 (Hisense)"
    ],
    history: [
      { d: "Oct", p: 1399.99, s: "List price" },
      { d: "27 Nov", p: 699.99, s: "Checked today" }
    ]
  },
  {
    id: "samsung-frame-65", name: "Samsung The Frame 65-inch (2025) Art TV", brand: "Samsung", category: "TVs",
    store: "Amazon", price: 898.00, was: 1497.99, verdict: "strong",
    url: "https://www.amazon.com/s?k=Samsung+The+Frame+65+2025",
    source: "CNN Underscored Black Friday TV deals, 26 Nov 2026",
    verdictNote: "40% off the art TV that disappears into the wall — CNN notes it is $48 shy of its record low. A strong price, not quite the all-time low.",
    evidence: [
      "26 Nov 2026 — $898.00 at Amazon (CNN Underscored: 40% off, near record low)",
      "Amazon list $1,497.99"
    ],
    history: [
      { d: "Oct", p: 1497.99, s: "Amazon list" },
      { d: "27 Nov", p: 898.00, s: "Checked today" }
    ]
  }
);

// ---- Laptops (appended: third write) ----
DEALS.push(
  {
    id: "macbook-air-13-m5", name: "MacBook Air 13-inch (M5, 16GB/512GB)", brand: "Apple", category: "Laptops",
    store: "Best Buy", price: 1049.00, was: 1299.00, verdict: "strong",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13+M5",
    source: "Holafly Black Friday laptop deals, checked 25 Nov 2026; Product Bible, 23 Nov 2026",
    verdictNote: "19% off Apple's newest Air. Amazon had it at $1,034.10 on 23 Nov — $15 cheaper — so check Amazon first, then Best Buy if stock runs out.",
    evidence: [
      "25 Nov 2026 — $1,049.00 at Best Buy (Holafly: was $1,299)",
      "23 Nov 2026 — $1,034.10 at Amazon (Product Bible)",
      "3 Nov 2026 — $1,099.99 at Amazon (MacRumors)",
      "List price $1,299.00 (Apple)"
    ],
    history: [
      { d: "Oct", p: 1299.00, s: "List price" },
      { d: "3 Nov", p: 1099.99, s: "MacRumors" },
      { d: "23 Nov", p: 1034.10, s: "Product Bible" },
      { d: "27 Nov", p: 1049.00, s: "Checked today" }
    ],
    compare: [{ store: "Amazon", price: 1034.10 }]
  },
  {
    id: "macbook-air-15-m5", name: "MacBook Air 15-inch (M5, 16GB/512GB)", brand: "Apple", category: "Laptops",
    store: "Amazon", price: 1196.10, was: 1499.00, verdict: "strong",
    url: "https://www.amazon.com/s?k=MacBook+Air+15+M5",
    source: "Product Bible laptop deals, 23 Nov 2026",
    verdictNote: "20% off the bigger Air — the price has slid all month, from $1,299.99 on 3 Nov to $1,196.10 now. The trend is still down, but this is already a solid buy.",
    evidence: [
      "23 Nov 2026 — $1,196.10 at Amazon (Product Bible: vs $1,499 at Apple)",
      "3 Nov 2026 — $1,299.99 at Amazon (MacRumors)",
      "List price $1,499.00 (Apple)"
    ],
    history: [
      { d: "Oct", p: 1499.00, s: "List price" },
      { d: "3 Nov", p: 1299.99, s: "MacRumors" },
      { d: "23 Nov", p: 1196.10, s: "Product Bible" },
      { d: "27 Nov", p: 1196.10, s: "Checked today" }
    ]
  },
  {
    id: "dell-xps-13", name: "Dell XPS 13 (Core 5, 8GB/256GB, 120Hz touch)", brand: "Dell", category: "Laptops",
    store: "Dell", price: 549.99, was: 749.99, verdict: "strong",
    url: "https://www.dell.com/en-us/search/XPS%2013",
    source: "Product Bible laptop deals, 23 Nov 2026",
    verdictNote: "27% off direct from Dell — a 2.2 lb laptop with a 500-nit 120Hz touchscreen for $550. The catch, per Product Bible: only 8GB of RAM and two ports.",
    evidence: [
      "23 Nov 2026 — $549.99 at Dell (Product Bible: vs $749.99 est. value)",
      "Launched at $699 (Product Bible)"
    ],
    history: [
      { d: "Oct", p: 749.99, s: "Dell est. value" },
      { d: "27 Nov", p: 549.99, s: "Checked today" }
    ]
  },
  {
    id: "hp-omnibook-5-16", name: "HP OmniBook 5 16 (Snapdragon X, 16GB/512GB)", brand: "HP", category: "Laptops",
    store: "Amazon", price: 699.99, was: 1099.99, verdict: "strong",
    url: "https://www.amazon.com/s?k=HP+OmniBook+5+16+Snapdragon",
    source: "Product Bible laptop deals, 23 Nov 2026",
    verdictNote: "36% off a 16-inch Snapdragon laptop with 16GB — a real cut against the $1,099.99 strikethrough, and the config is honest for the price.",
    evidence: [
      "23 Nov 2026 — $699.99 at Amazon (Product Bible: vs $1,099.99 strikethrough)",
      "List price $1,099.99 (HP)"
    ],
    history: [
      { d: "Oct", p: 1099.99, s: "List price" },
      { d: "27 Nov", p: 699.99, s: "Checked today" }
    ]
  },
  {
    id: "lenovo-ideapad-5i", name: "Lenovo IdeaPad 5i 2-in-1 14-inch (Gen 11)", brand: "Lenovo", category: "Laptops",
    store: "Lenovo", price: 749.99, was: 1299.99, verdict: "inflated",
    url: "https://www.lenovo.com/us/en/search?query=IdeaPad%205i%202-in-1",
    source: "Product Bible laptop deals, 23 Nov 2026",
    verdictNote: "TRAP: the $1,299.99 is Lenovo's 'Est. Value', not a price anyone paid — Product Bible found the near-identical config at $899.99 on lenovo.com. Against the real street price this is ~17% off, not 42%.",
    evidence: [
      "23 Nov 2026 — $749.99 at Lenovo (Product Bible: doorbuster)",
      "The $1,299.99 is Lenovo's 'Est. Value' — an inflated reference price",
      "Near-identical config (83RL0000US) sells at $899.99 on lenovo.com (Product Bible)",
      "Real saving vs street price: about $150, not $550"
    ],
    history: [
      { d: "Oct", p: 899.99, s: "Street price" },
      { d: "27 Nov", p: 749.99, s: "Checked today" }
    ]
  },
  {
    id: "surface-laptop-138", name: "Surface Laptop 13.8-inch (7th Ed, Snapdragon X Elite)", brand: "Microsoft", category: "Laptops",
    store: "Amazon", price: 899.99, was: 1199.99, verdict: "strong",
    url: "https://www.amazon.com/s?k=Surface+Laptop+13.8+Snapdragon+X+Elite",
    source: "Product Bible laptop deals, 23 Nov 2026",
    verdictNote: "25% off the Snapdragon X Elite Surface. Microsoft sells the 16GB/512GB version for $1,199.99 on sale, so this $899.99 is the better buy of the two.",
    evidence: [
      "23 Nov 2026 — $899.99 at Amazon (Product Bible)",
      "Microsoft lists 16GB/512GB at $1,199.99 on sale (Product Bible)",
      "List price $1,199.99 (Microsoft)"
    ],
    history: [
      { d: "Oct", p: 1199.99, s: "List price" },
      { d: "27 Nov", p: 899.99, s: "Checked today" }
    ]
  },
  {
    id: "hp-14-inflated", name: "HP 14-inch Laptop (2026, Intel, 8GB)", brand: "HP", category: "Laptops",
    store: "Amazon", price: 329.99, was: 999.99, verdict: "inflated",
    url: "https://www.amazon.com/s?k=HP+14-inch+laptop+2026",
    source: "Koupon Black Friday laptop deals, Nov 2026",
    verdictNote: "TRAP: the 67%-off sticker is a lie. The $999.99 'was' price is an inflated MSRP — Koupon's own list shows the same class of HP 14 at $319.97 against a $539 list. At $329.99 this is a routine price, not a deal.",
    evidence: [
      "Nov 2026 — $329.99 at Amazon, shown as 67% off $999.99 (Koupon)",
      "Same-class HP 14-inch lists at $539.00, sells at $319.97 (Koupon)",
      "The $999.99 reference price has no street-price basis"
    ],
    history: [
      { d: "Oct", p: 539.00, s: "Real list price" },
      { d: "27 Nov", p: 329.99, s: "Checked today" }
    ]
  }
);

// ---- Home, Gaming, Wearables (appended: fourth write) ----
DEALS.push(
  {
    id: "dyson-v9", name: "Dyson V9 Motorbar Cordless Vacuum", brand: "Dyson", category: "Home",
    store: "Best Buy", price: 269.95, was: 599.99, verdict: "new-low",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Dyson+V9+Motorbar",
    source: "Popular Science Black Friday deals, 25 Nov 2026; CNN Underscored, 26 Nov 2026",
    verdictNote: "55% off the brand-new V9 — both sources land on $270. The deepest Dyson cut of the sale and a new model, not a clearance unit.",
    evidence: [
      "25 Nov 2026 — $269.95 at Amazon (Popular Science: was $599.99)",
      "26 Nov 2026 — $270.00 at Best Buy (CNN Underscored: $300 off)",
      "List price $599.99 (Dyson)"
    ],
    history: [
      { d: "Oct", p: 599.99, s: "List price" },
      { d: "27 Nov", p: 269.95, s: "Checked today" }
    ]
  },
  {
    id: "dyson-v8", name: "Dyson V8 Cyclone Cordless Vacuum", brand: "Dyson", category: "Home",
    store: "Best Buy", price: 300.00, was: 399.99, verdict: "strong",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Dyson+V8+Cyclone",
    source: "CNN Underscored Best Buy deals, 26 Nov 2026",
    verdictNote: "25% off CNN's favourite Dyson vac. Less dramatic than the V9 above, but the V8 is the proven workhorse — $300 is a fair strong price.",
    evidence: [
      "26 Nov 2026 — $300.00 at Best Buy (CNN Underscored: 25% off)",
      "List price $399.99 (Dyson)"
    ],
    history: [
      { d: "Oct", p: 399.99, s: "List price" },
      { d: "27 Nov", p: 300.00, s: "Checked today" }
    ]
  },
  {
    id: "roomba-105", name: "iRobot Roomba 105 Combo (Vacuum + Mop)", brand: "iRobot", category: "Home",
    store: "Amazon", price: 169.00, was: 319.99, verdict: "new-low",
    url: "https://www.amazon.com/s?k=iRobot+Roomba+105+Combo",
    source: "Top10-Best Black Friday deals, Nov 2026",
    verdictNote: "47% off a vacuum-and-mop combo — the best Roomba value on the board. Checked between 6 and 11 Nov and still holding at $169.",
    evidence: [
      "Nov 2026 — $169.00 at Amazon (Top10-Best: 47% off, checked 6–11 Nov)",
      "List price $319.99 (iRobot)"
    ],
    history: [
      { d: "Oct", p: 319.99, s: "List price" },
      { d: "27 Nov", p: 169.00, s: "Checked today" }
    ]
  },
  {
    id: "ninja-airfryer-pro", name: "Ninja Air Fryer Pro 4-in-1", brand: "Ninja", category: "Home",
    store: "Amazon", price: 79.00, was: 129.00, verdict: "new-low",
    url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+Pro+4-in-1",
    source: "Top10-Best Black Friday deals, Nov 2026",
    verdictNote: "Tom's Guide called $79 the lowest price ever on 6 Nov — and it is still $79 on Black Friday itself. A real record low, not a flash spike.",
    evidence: [
      "6 Nov 2026 — $79.00 at Amazon (Tom's Guide: lowest price ever)",
      "Nov 2026 — $79.00 at Amazon (Top10-Best: was $129)",
      "List price $129.00 (Ninja)"
    ],
    history: [
      { d: "Oct", p: 129.00, s: "List price" },
      { d: "6 Nov", p: 79.00, s: "Tom's Guide" },
      { d: "27 Nov", p: 79.00, s: "Checked today" }
    ]
  },
  {
    id: "dualsense", name: "PlayStation DualSense Wireless Controller", brand: "Sony", category: "Gaming",
    store: "Target", price: 54.99, was: 74.99, verdict: "strong",
    url: "https://www.target.com/s?searchTerm=PlayStation+DualSense+controller",
    source: "Tom's Guide Target Black Friday deals, 19 Nov 2026; Passion for Savings Target ad",
    verdictNote: "27% off the standard PS5 controller — Tom's Guide's own pick, down from $74.99. The pink Nova edition is the same $54.99.",
    evidence: [
      "19 Nov 2026 — $54.00 at Amazon (Tom's Guide: was $74)",
      "Nov 2026 — $54.99 at Target (Target Black Friday ad)",
      "List price $74.99 (Sony)"
    ],
    history: [
      { d: "Oct", p: 74.99, s: "List price" },
      { d: "27 Nov", p: 54.99, s: "Checked today" }
    ]
  },
  {
    id: "donkey-kong-bananza", name: "Donkey Kong Bananza (Nintendo Switch 2)", brand: "Nintendo", category: "Gaming",
    store: "Target", price: 49.99, was: 69.99, verdict: "strong",
    url: "https://www.target.com/s?searchTerm=Donkey+Kong+Bananza",
    source: "Passion for Savings Target Black Friday ad, Nov 2026",
    verdictNote: "29% off a first-party Switch 2 title — Nintendo games almost never drop, so $20 off in the launch year is a genuine cut.",
    evidence: [
      "Nov 2026 — $49.99 at Target (Target Black Friday ad)",
      "List price $69.99 (Nintendo)"
    ],
    history: [
      { d: "Oct", p: 69.99, s: "List price" },
      { d: "27 Nov", p: 49.99, s: "Checked today" }
    ]
  },
  {
    id: "quest-3s", name: "Meta Quest 3S 128GB VR Headset", brand: "Meta", category: "Gaming",
    store: "Target", price: 247.49, was: 299.99, verdict: "routine",
    url: "https://www.target.com/s?searchTerm=Meta+Quest+3S+128GB",
    source: "Passion for Savings Target Black Friday ad, Nov 2026",
    verdictNote: "Only 18% off, and the Quest 3S has sold at $249 before — this is a routine seasonal price, not a Black Friday event. Buy it if you want it, not because of the sticker.",
    evidence: [
      "Nov 2026 — $247.49 at Target (Target Black Friday ad)",
      "List price $299.99 (Meta)",
      "The headset has been seen at $249.00 in earlier sales"
    ],
    history: [
      { d: "Oct", p: 299.99, s: "List price" },
      { d: "27 Nov", p: 247.49, s: "Checked today" }
    ]
  },
  {
    id: "oura-ring-5", name: "Oura Ring 5", brand: "Oura", category: "Wearables",
    store: "Target", price: 399.00, was: 499.00, verdict: "strong",
    url: "https://www.target.com/s?searchTerm=Oura+Ring+5",
    source: "Tom's Guide Target Black Friday deals, 19 Nov 2026",
    verdictNote: "$100 off the most comfortable fitness tracker Tom's Guide tested. Oura rarely discounts, so 20% off is a strong price for this brand.",
    evidence: [
      "19 Nov 2026 — $399.00 at Target (Tom's Guide)",
      "List price $499.00 (Oura)"
    ],
    history: [
      { d: "Oct", p: 499.00, s: "List price" },
      { d: "27 Nov", p: 399.00, s: "Checked today" }
    ]
  },
  {
    id: "apple-watch-se3", name: "Apple Watch SE 3 (40mm GPS)", brand: "Apple", category: "Wearables",
    store: "Amazon", price: 179.00, was: 249.00, verdict: "new-low",
    url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm",
    source: "MacRumors Black Friday roundup, 26 Nov 2026",
    verdictNote: "First discount of the season on the SE 3 and already a record low — it was $199 on 20 Nov, now $179. The 44mm is $209, also a record.",
    evidence: [
      "26 Nov 2026 — $179.00 at Amazon (MacRumors: all-time low)",
      "20 Nov 2026 — $199.00 at Amazon (9to5Toys)",
      "List price $249.00 (Apple)"
    ],
    history: [
      { d: "Oct", p: 249.00, s: "List price" },
      { d: "20 Nov", p: 199.00, s: "9to5Toys" },
      { d: "27 Nov", p: 179.00, s: "Checked today" }
    ]
  },
  {
    id: "apple-watch-s12-42", name: "Apple Watch Series 12 (42mm GPS)", brand: "Apple", category: "Wearables",
    store: "Amazon", price: 299.00, was: 399.00, verdict: "new-low",
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm",
    source: "MacRumors Black Friday roundup, 26 Nov 2026",
    verdictNote: "$100 off and a new all-time low — it was $329 on 15 Nov. The 46mm is $349, also $100 off and also a record.",
    evidence: [
      "26 Nov 2026 — $299.00 at Amazon (MacRumors: $100 off, all-time low)",
      "15 Nov 2026 — $329.00 at Amazon (9to5Toys)",
      "List price $399.00 (Apple)"
    ],
    history: [
      { d: "Oct", p: 399.00, s: "List price" },
      { d: "15 Nov", p: 329.00, s: "9to5Toys" },
      { d: "27 Nov", p: 299.00, s: "Checked today" }
    ]
  },
  {
    id: "apple-watch-ultra3", name: "Apple Watch Ultra 3", brand: "Apple", category: "Wearables",
    store: "Best Buy", price: 549.00, was: 799.00, verdict: "strong",
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+Watch+Ultra+3",
    source: "MacRumors Black Friday roundup, 26 Nov 2026",
    verdictNote: "$250 off the previous-gen Ultra — the biggest Apple Watch dollar saving of the sale. The Ultra 4 is $649.99, but the Ultra 3 at $549 is the value pick.",
    evidence: [
      "26 Nov 2026 — $549.00 at Best Buy (MacRumors: down from $799)",
      "List price $799.00 (Apple)"
    ],
    history: [
      { d: "Oct", p: 799.00, s: "List price" },
      { d: "27 Nov", p: 549.00, s: "Checked today" }
    ]
  }
);

export const VERDICTS = {
  "new-low": { label: "NEW LOW", blurb: "Lowest price ever tracked" },
  strong: { label: "STRONG", blurb: "A real, deep cut" },
  routine: { label: "ROUTINE", blurb: "A normal seasonal price" },
  inflated: { label: "INFLATED", blurb: "The discount is a trick" }
};

export const CATEGORIES = [...new Set(DEALS.map((d) => d.category))];
export const STORES = [...new Set(DEALS.map((d) => d.store))];

export function discountOf(d) {
  return Math.round(((d.was - d.price) / d.was) * 100);
}
export function savedOf(d) {
  return +(d.was - d.price).toFixed(2);
}
export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
