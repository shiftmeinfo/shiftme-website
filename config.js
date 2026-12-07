/*
  ShiftMe website settings
  ------------------------
  This is the ONE file you edit to change prices, contact details and booking rules.
  Save it on GitHub and the live site updates in about a minute.
*/
window.SHIFTME_CONFIG = {

  // Paste your Google Apps Script web app URL here (see SETUP-GUIDE.md, Part 1).
  // While this is empty the site runs in preview mode and bookings are NOT saved.
  API_URL: "https://script.google.com/macros/s/AKfycbzFFjS5zMntLnX_prOcPUK3y825_Z6nIXnvHul6JsGnPDHC2ipRx0CuaTTMKz5-vqEkvg/exec",

  // Booking rules
  MAX_BOOKINGS_PER_DAY: 2,     // a date is blocked automatically once it has this many bookings
  MIN_NOTICE_DAYS: 1,          // 1 = customers can book from tomorrow onwards
  BOOK_AHEAD_DAYS: 120,        // how far ahead the calendar goes
  CLOSED_WEEKDAYS: [],         // e.g. [0] closes Sundays. 0 Sun, 1 Mon ... 6 Sat

  // Arrival slots. Each slot can be taken once per day.
  // "days" lists the weekdays a slot is offered: 0 Sun, 1 Mon ... 6 Sat. Leave it out to offer it every day.
  SLOTS: [
    { id: "morning",   label: "Morning",   time: "9am start" },
    { id: "afternoon", label: "Afternoon", time: "1pm start", days: [1, 2, 3, 4, 5, 6] }   // not Sundays (we close at 1pm)
  ],

  // Quick quote mileage. Charged on the full round trip (London to pickup, pickup to drop off,
  // drop off back to London) when either address is outside London. London to London moves are free.
  MILEAGE: {
    PER_MILE: 0.30,      // £ per mile
    ROAD_FACTOR: 1.2,    // straight line distance x this = estimated road miles
    LONDON: { lat: 51.5074, lon: -0.1278 }   // Charing Cross, where mileage is counted from
  },
  // Mileage is worked out from the customer's postcodes and added to the booking total automatically,
  // using the miles100 / miles10 / miles1 add ons below. If you change PER_MILE, change their prices too.

  // Stairs with no lift: the 1st floor is included, then PER_FLOOR for each floor above it, at each address.
  STAIRS: { FREE_FLOORS: 1, PER_FLOOR: 20 },

  // Call out limits. Shown on the site and in the box customers tick when booking a call out.
  CALL_OUT: { MAX_ITEMS: "5 items or 10 boxes", MAX_HOURS: 2, EXTRA_HOUR: 45 },

  // Contact details
  PHONE_DISPLAY: "020 3488 8610",
  PHONE_LINK: "+442034888610",
  WHATSAPP: "447457411586",
  EMAIL: "shiftmeinfo@gmail.com",
  INSTAGRAM: "shiftmeuk",
  HOURS: "Monday to Saturday 9am to 5:30pm, Sunday 9am to 1pm",

  // Packages. Change a price here and it updates everywhere on the site.
  PACKAGES: [
    { id: "f1", group: "flat",  size: 1, name: "1 bedroom flat",  price: 162.5, load: 3,
      items: ["Bed and mattress", "Wardrobe", "Chest of drawers", "2 bedside tables", "Bookcase", "Coffee table", "TV and stand", "2 seater sofa", "2 dining chairs", "Up to 5 large and 5 medium boxes", "1 suitcase"] },
    { id: "f2", group: "flat",  size: 2, name: "2 bedroom flat",  price: 237.5, load: 5,
      items: ["Double bed and king bed with mattresses", "Double wardrobe and 2 wardrobes", "Chest of drawers", "3 bedside tables", "Microwave", "Fridge freezer", "4 seater dining table and 4 chairs", "Bookcase", "Coffee table", "TV and stand", "3 seater sofa", "Up to 15 large and 10 medium boxes", "2 suitcases"] },
    { id: "f3", group: "flat",  size: 3, name: "3 bedroom flat",  price: 325, load: 7,
      items: ["3 double beds with mattresses", "4 bedside tables", "Chest of drawers", "2 double wardrobes", "Microwave", "Fridge freezer", "6 seater dining table and 6 chairs", "Coffee table", "TV and stand", "3 seater sofa", "Up to 25 large and 10 medium boxes", "3 suitcases"] },

    { id: "h1", group: "house", size: 1, name: "1 bedroom house", price: 187.5, load: 4,
      items: ["Bed and mattress", "Wardrobe", "Chest of drawers", "2 bedside tables", "Bookcase", "Coffee table", "Kitchen table and 2 chairs", "Washing machine", "TV and stand", "2 seater sofa", "Armchair", "Up to 8 large and 5 medium boxes", "1 suitcase"] },
    { id: "h2", group: "house", size: 2, name: "2 bedroom house", price: 262.5, load: 6,
      items: ["Double bed and single bed with mattresses", "2 wardrobes", "Chest of drawers", "3 bedside tables", "Kitchen table and 4 chairs", "Washing machine", "Fridge freezer", "Microwave", "Bookcase", "Coffee table", "TV and stand", "3 seater sofa", "Armchair", "Up to 18 large and 10 medium boxes", "2 suitcases"] },
    { id: "h3", group: "house", size: 3, name: "3 bedroom house", price: 362.5, load: 8,
      items: ["3 double beds with mattresses", "4 bedside tables", "2 double wardrobes", "Chest of drawers", "Kitchen table and 6 chairs", "Washing machine", "Fridge freezer", "Microwave", "Coffee table", "TV and stand", "3 seater sofa", "Armchair", "Up to 28 large and 10 medium boxes", "3 suitcases"] },
    { id: "h4", group: "house", size: 4, name: "4 bedroom house", price: 475, load: 10,
      items: ["King size bed and 3 double beds with mattresses", "5 bedside tables", "2 double wardrobes and 2 wardrobes", "Chest of drawers", "Kitchen table and 6 chairs", "Washing machine", "Fridge freezer", "Microwave", "Coffee table", "TV and stand", "3 seater sofa", "Armchair", "Up to 35 large and 15 medium boxes", "4 suitcases"] },

    { id: "s1", group: "small", size: 1, name: "Call out, 1 mover",  price: 83,  load: 1,
      items: ["Up to 5 items or 10 boxes", "One mover and the van for up to 2 hours", "Extra time is £45 an hour, add it when you book"] },
    { id: "s2", group: "small", size: 2, name: "Call out, 2 movers", price: 124.5, load: 2,
      items: ["Up to 5 items or 10 boxes, including bulky ones like sofas and fridges", "Two movers and the van for up to 2 hours", "Extra time is £45 an hour, add it when you book"] }
  ],

  // Add ons customers can pick when booking.
  // per: "item" lets them choose a quantity, "hour" is charged per hour with a minimum.
  // groups / sizes (optional) only show an add on for matching packages, e.g. sizes: [2] = 2 bedroom only.
  // Packing prices cover the boxes, paper and tape for that size of home (see the packing materials sheet).
  ADDONS: [
    { id: "dismantle",  name: "Dismantling service",            price: 40, per: "once", note: "Furniture taken apart before the move" },
    { id: "assembly",   name: "Assembly service",               price: 40, per: "once", note: "Furniture rebuilt at your new home" },

    // Full packing: our team packs everything, all materials included
    { id: "packfull1",  name: "Full packing, materials included", price: 260, per: "once", groups: ["flat", "house"], sizes: [1], note: "We pack your whole home. Boxes, paper and tape included" },
    { id: "packfull2",  name: "Full packing, materials included", price: 415, per: "once", groups: ["flat", "house"], sizes: [2], note: "We pack your whole home. Boxes, paper and tape included" },
    { id: "packfull3",  name: "Full packing, materials included", price: 595, per: "once", groups: ["flat", "house"], sizes: [3], note: "We pack your whole home. Boxes, paper and tape included" },
    { id: "packfull4",  name: "Full packing, materials included", price: 775, per: "once", groups: ["flat", "house"], sizes: [4], note: "We pack your whole home. Boxes, paper and tape included" },

    // Part packing: kitchen and fragile items only. About 2 hours labour plus glass cartons, paper, boxes and tape
    { id: "packkitchen", name: "Kitchen and fragile packing, materials included", price: 155, per: "once", groups: ["flat", "house"], note: "We pack your kitchen, glassware and fragile items" },

    // Materials only: for customers who pack themselves
    { id: "materials1", name: "Packing materials only, you pack", price: 140, per: "once", groups: ["flat", "house"], sizes: [1], note: "Boxes, wardrobe boxes, paper and tape delivered for you to pack" },
    { id: "materials2", name: "Packing materials only, you pack", price: 215, per: "once", groups: ["flat", "house"], sizes: [2], note: "Boxes, wardrobe boxes, paper and tape delivered for you to pack" },
    { id: "materials3", name: "Packing materials only, you pack", price: 315, per: "once", groups: ["flat", "house"], sizes: [3], note: "Boxes, wardrobe boxes, paper and tape delivered for you to pack" },
    { id: "materials4", name: "Packing materials only, you pack", price: 415, per: "once", groups: ["flat", "house"], sizes: [4], note: "Boxes, wardrobe boxes, paper and tape delivered for you to pack" },

    // Call outs: small jobs keep hourly packing help
    { id: "packing",    name: "Packing service",                price: 40, per: "hour", min: 2, groups: ["small"], note: "£40 an hour, 2 hour minimum" },
    { id: "materials",  name: "Packaging materials, up to 5 boxes", price: 25, per: "once", groups: ["small"], note: "5 boxes, tape and bubble wrap" },

    // Unpacking: priced by home size (about 2, 3, 4 or 5 hours at £40 an hour)
    { id: "unpacking",  name: "Unpacking, up to 10 boxes",      price: 25,  per: "once", groups: ["small"], note: "We unpack your boxes at the new place" },
    { id: "unpack1",    name: "Unpacking service",              price: 80,  per: "once", groups: ["flat", "house"], sizes: [1], note: "We unpack your boxes at the new place" },
    { id: "unpack2",    name: "Unpacking service",              price: 120, per: "once", groups: ["flat", "house"], sizes: [2], note: "We unpack your boxes at the new place" },
    { id: "unpack3",    name: "Unpacking service",              price: 160, per: "once", groups: ["flat", "house"], sizes: [3], note: "We unpack your boxes at the new place" },
    { id: "unpack4",    name: "Unpacking service",              price: 200, per: "once", groups: ["flat", "house"], sizes: [4], note: "We unpack your boxes at the new place" },
    { id: "bed",        name: "Bed dismantle and reassemble",   price: 45, per: "item", note: "Per bed" },
    { id: "kingbed",    name: "King size bed",                  price: 60, per: "item", note: "Dismantle and reassemble" },
    { id: "wardrobe",   name: "Standard wardrobe",              price: 55, per: "item", note: "Dismantle and reassemble" },
    { id: "bigwardrobe",name: "Large or double wardrobe",       price: 70, per: "item", note: "Dismantle and reassemble" },
    { id: "table",      name: "Dining table",                   price: 35, per: "item", note: "Dismantle and reassemble" },
    { id: "otherlarge", name: "Other large furniture",          price: 45, per: "item", note: "Dismantle and reassemble" },
    { id: "labour",     name: "Extra time",                     price: 45, per: "hour", min: 1, note: "£45 an hour. Book it now if your job may run over" },

    // Added automatically from the customer's details (not shown in the extras list)
    { id: "stairs",     name: "Stairs, no lift",                price: 20,  per: "item", auto: true, note: "Per floor above the 1st, at each address" },
    { id: "miles100",   name: "Mileage, 100 miles",             price: 30,  per: "item", auto: true, note: "30p a mile" },
    { id: "miles10",    name: "Mileage, 10 miles",              price: 3,   per: "item", auto: true, note: "30p a mile" },
    { id: "miles1",     name: "Mileage, 1 mile",                price: 0.3, per: "item", auto: true, note: "30p a mile" },

    { id: "waiting",    name: "2 hours waiting time",           price: 70, per: "item", note: "If you need us to wait on the day" }
  ],

  // Shown under pricing for transparency, not selectable.
  OTHER_CHARGES: [
    { name: "Late arrival fee", price: 25, note: "Applies for arrivals 1 to 30 minutes late" }
  ]
};
