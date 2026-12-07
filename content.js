/* =====================================================================
   24 SCHEME KTU PORTAL - ALL PUBLIC CONTENT IN THIS ONE FILE
   Edit the texts below. Keep the quotes and commas as they are.
   Level must be exactly "mini" or "major".
   ===================================================================== */

window.PORTAL = {

  name: "24 Scheme KTU",

  hero: {
    eyebrow: "For KTU engineering students",
    title: "Study help and project ideas for the KTU 2024 scheme.",
    text: "Watch our videos on YouTube, browse Civil and Electrical project ideas, and log in to see the full details of each project."
  },

  youtube: {
    handle: "@24schemeKTU",
    url: "https://www.youtube.com/@24schemeKTU",
    /* Used to show the channel's latest uploads automatically. */
    channelId: "UCBHJsWQN9OF5vzIVh8foPew"
  },

  /* The ONLY phone number shown on this portal. */
  contact: {
    phone: "+91 8891554439",
    whatsapp: "918891554439"
  },

  /* The owner's login number. After logging in with it you will see an
     "Import starter projects" button (see README). Must match your phone. */
  ownerPhone: "+918891554439",

  /* PUBLIC project overview. Anyone can see these titles, so Google can
     find them. The full details are in the login-protected area. */
  categories: [
    {
      id: "civil",
      name: "Civil Engineering",
      icon: "🏗️",
      intro: "Structures, materials and roads.",
      items: [
        { id: "self-healing-concrete", level: "major", title: "Self-healing concrete", blurb: "Concrete that can close its own small cracks." },
        { id: "seismic-retrofitting", level: "major", title: "Seismic retrofitting of buildings", blurb: "Strengthening existing buildings against earthquakes." },
        { id: "bamboo-reinforced-beams", level: "mini", title: "Bamboo reinforced concrete beams", blurb: "Testing bamboo as a low-cost substitute for steel bars." },
        { id: "pervious-concrete-pavement", level: "mini", title: "Pervious concrete pavement", blurb: "Paving that lets rainwater drain through it." },
        { id: "plastic-roads", level: "mini", title: "Plastic roads", blurb: "Using waste plastic in road-making mixes." }
      ]
    },
    {
      id: "electrical",
      name: "Electrical Engineering",
      icon: "⚡",
      intro: "Power systems and automation.",
      items: [
        { id: "solar-tracker", level: "mini", title: "Solar tracker", blurb: "A panel mount that follows the sun to collect more energy." },
        { id: "power-factor-correction", level: "mini", title: "Automatic power factor correction", blurb: "Switching capacitors automatically to improve power factor." },
        { id: "microgrid-energy-management", level: "major", title: "Microgrid energy management", blurb: "Balancing solar, battery and grid supply in a small network." },
        { id: "plc-conveyor", level: "major", title: "PLC-based automated conveyor system", blurb: "A conveyor controlled by a programmable logic controller." }
      ]
    }
  ],

  /* FULL DETAILS (login-protected). These are only used by the
     "Import starter projects" button, which copies them into your
     Firestore database. After that, edit them in the Firebase console.
     They are general starting notes - always confirm scope and
     requirements with your guide and the university. */
  seed: [
    { id: "self-healing-concrete", category: "civil", level: "major", title: "Self-healing concrete",
      overview: "Self-healing concrete contains an added agent, such as bacteria-based capsules or crystalline admixtures, that reacts with water and air to seal small cracks. The project compares healing performance against ordinary concrete.",
      components: ["Cement, sand, aggregate and water", "Healing agent (bacterial spores with nutrients, or a crystalline admixture)", "Cube and beam moulds", "Compression testing machine"],
      outcomes: ["Crack closure after curing periods", "Compressive strength vs a normal mix", "Water permeability before and after healing"] },
    { id: "seismic-retrofitting", category: "civil", level: "major", title: "Seismic retrofitting of buildings",
      overview: "Retrofitting strengthens an existing building so it can resist earthquake forces. Typical methods include jacketing columns, adding shear walls or bracing, and wrapping members with fibre sheets.",
      components: ["A sample RC building model", "Structural analysis software", "IS 1893 and IS 13935 guidance", "Details of the chosen retrofit method"],
      outcomes: ["Before and after drift and base shear", "Comparison of two retrofit methods", "Cost and practicality notes"] },
    { id: "bamboo-reinforced-beams", category: "civil", level: "mini", title: "Bamboo reinforced concrete beams",
      overview: "Treated bamboo strips replace steel reinforcement in small beams. The project tests how much load the beams carry and how they crack.",
      components: ["Treated bamboo strips", "Concrete mix and beam moulds", "Water-proofing coating for bamboo", "Flexural (bending) test setup"],
      outcomes: ["Load-deflection behaviour", "Comparison with steel-reinforced beams", "Bond between bamboo and concrete"] },
    { id: "pervious-concrete-pavement", category: "civil", level: "mini", title: "Pervious concrete pavement",
      overview: "Pervious concrete has little or no fine aggregate, so water passes through its pores. The project studies the balance between permeability and strength.",
      components: ["Coarse aggregate of a single size", "Cement and water", "Cylinder moulds", "Permeability test apparatus"],
      outcomes: ["Void content and permeability", "Compressive strength", "Suitability for footpaths and parking areas"] },
    { id: "plastic-roads", category: "civil", level: "mini", title: "Plastic roads",
      overview: "Cleaned and shredded waste plastic is blended into the bituminous mix used for road surfaces. The project tests whether it improves the mix.",
      components: ["Shredded waste plastic", "Aggregate and bitumen", "Marshall stability test equipment", "Penetration and softening point tests"],
      outcomes: ["Marshall stability and flow", "Comparison with a plain bitumen mix", "Plastic content that works best"] },
    { id: "solar-tracker", category: "electrical", level: "mini", title: "Solar tracker",
      overview: "A solar tracker turns a panel toward the sun during the day. A single-axis version uses light sensors, a small controller and a motor.",
      components: ["Solar panel", "Two LDR light sensors", "Microcontroller (for example Arduino)", "Servo or DC motor and driver", "Mounting frame"],
      outcomes: ["Energy gain compared with a fixed panel", "Tracking accuracy", "Power used by the tracker itself"] },
    { id: "power-factor-correction", category: "electrical", level: "mini", title: "Automatic power factor correction",
      overview: "The system measures the power factor of a load and switches capacitor banks in or out to bring it close to unity.",
      components: ["Current and voltage sensing", "Microcontroller", "Capacitor bank with relays", "Inductive test load", "Display"],
      outcomes: ["Power factor before and after correction", "Number of capacitor steps needed", "Reduced reactive power"] },
    { id: "microgrid-energy-management", category: "electrical", level: "major", title: "Microgrid energy management",
      overview: "A small microgrid combines solar, a battery and the grid. An energy management strategy decides which source supplies the load at each moment.",
      components: ["Solar source model", "Battery storage model", "Load profile", "Simulation tool such as MATLAB/Simulink", "Control strategy"],
      outcomes: ["Energy drawn from the grid with and without the strategy", "Battery charge and discharge behaviour", "Cost or loss comparison"] },
    { id: "plc-conveyor", category: "electrical", level: "major", title: "PLC-based automated conveyor system",
      overview: "A PLC runs a conveyor with sensors that detect, count and sort items. Ladder logic controls the motor and any diverters.",
      components: ["PLC and programming software", "Conveyor with motor and drive", "Proximity or IR sensors", "Contactors and indicator lamps", "Emergency stop"],
      outcomes: ["Working ladder logic program", "Item counting and sorting", "Safety interlocks demonstrated"] }
  ]
};
