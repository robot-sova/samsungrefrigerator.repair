export interface ModelFaqItem {
  q: string;
  a: string;
}

export interface Model {
  slug: string;
  title: string;
  description: string;
  longIntro: string;
  commonIssues: string[];
  typicalRepairs: string[];
  faq: ModelFaqItem[];
}

export const MODELS: Model[] = [
  {
    slug: 'family-hub',
    title: 'Samsung Family Hub Refrigerator Repair',
    description:
      'Samsung Family Hub refrigerators add a touchscreen in the door (21.5 or 32 inches on most models), internal cameras, and Wi-Fi connectivity on top of a standard French Door, 4-Door Flex or side-by-side cooling platform.',
    longIntro:
      "Samsung Family Hub refrigerators are essentially a standard Samsung fridge — most often a French Door or 4-Door Flex, sometimes a side-by-side — with a tablet built into the door. From a repair perspective that means two distinct subsystems: the underlying cooling platform (compressor, evaporators, fans, defrost system, ice maker) which behaves like the same Samsung model without a screen, and the smart panel (touchscreen, cameras, Wi-Fi, app integration) which has its own failure modes that are unique to Family Hub.\n\nThe cooling-side issues on a Family Hub are the same ones we see across every Samsung French Door — ice maker freeze-ups in the fridge-section ice room, defrost system faults causing fridge-warm-freezer-cold patterns, and the occasional inverter board failure. The smart-panel issues are different: touchscreens that freeze and need a reboot (Samsung puts a power switch for the screen inside the top of the right door), internal cameras that stop loading in the SmartThings app, Wi-Fi that drops every few days, and (less often) a dead panel that requires replacement of the whole display assembly.\n\nWe service both halves. The good news is that smart-panel failures rarely affect cooling — even with a completely dead Family Hub touchscreen, the fridge keeps cooling normally because the main control board is separate from the screen. So a smart-panel issue is annoying but not urgent.",
    commonIssues: [
      'Touchscreen frozen, blank, or unresponsive',
      'Wi-Fi or SmartThings app pairing failures',
      'Internal cameras not loading in the app',
      'Ice maker freeze-ups (shared with all French Door models)',
      'Cooling fan or compressor failures',
      'Family Hub panel reboots itself randomly',
    ],
    typicalRepairs: [
      'Touchscreen / display assembly replacement',
      'Camera module replacement',
      'Wi-Fi module diagnosis and replacement',
      'Ice maker assembly replacement',
      'Defrost system parts (heater, sensor, thermal fuse)',
      'Inverter board replacement',
    ],
    faq: [
      {
        q: 'My Family Hub screen is dead but the fridge is still cooling. Is that normal?',
        a: "Yes — the smart panel and the cooling system are independent. A dead touchscreen does not affect cooling. We replace the display assembly to restore the screen.",
      },
      {
        q: 'Can the camera issue be fixed without replacing the whole panel?',
        a: 'Often, yes. The inner-view cameras are mounted in the door, separate from the screen assembly. We diagnose first and replace only what failed.',
      },
      {
        q: 'My Family Hub keeps disconnecting from Wi-Fi. Is that a hardware fault?',
        a: "Usually no — most Wi-Fi drops are router or network related. We check signal strength at the fridge first. If signal is fine and the issue persists, the Wi-Fi module on the panel may need replacement.",
      },
    ],
  },
  {
    slug: 'bespoke',
    title: 'Samsung Bespoke Refrigerator Repair',
    description:
      'The Samsung Bespoke line pairs door panels in a range of colors and finishes with the same cooling platforms as the rest of the lineup: French Door, 4-Door Flex and side-by-side.',
    longIntro:
      "Samsung Bespoke refrigerators are built on the same French Door, 4-Door Flex and side-by-side cooling platforms as the rest of the lineup. What sets them apart is the door finish — glass or steel panels in a range of colors — and features such as the Beverage Center with its AutoFill Water Pitcher. From a repair perspective the cooling platform underneath behaves like a non-Bespoke Samsung of the same generation.\n\nThe Bespoke-specific calls are mostly about the doors: alignment after delivery or a panel change, a door that no longer closes flush, and door-open alarms. The cooling-side issues — ice maker faults, defrost faults, inverter board failures — are the same as on the rest of the Samsung lineup and are repaired the same way.\n\nBeverage Center models add the AutoFill pitcher and an internal water dispenser, so a fill or leak complaint there means checking that water path as well. Samsung's panel shows 76C, or a blinking AutoFill indicator, when it detects water in the AutoFill compartment.",
    commonIssues: [
      'Door alignment shifting so the gasket no longer seals',
      'Door-open alarm that sounds with the doors closed',
      'Ice maker freeze-ups',
      'Compressor or evaporator fan failures',
      'AutoFill pitcher not filling, or 76C (water detected in the AutoFill compartment)',
      'Dispenser or Beverage Center leaks',
    ],
    typicalRepairs: [
      'Door alignment and hinge replacement',
      'Door switch replacement',
      'Ice maker assembly replacement',
      'Defrost system parts (heater, sensor, thermal fuse)',
      'Inverter board or main control board replacement',
      'AutoFill pitcher and Beverage Center water-path repair',
    ],
    faq: [
      {
        q: 'Can I swap the door panels myself or does that need a technician?',
        a: "That depends on the model — follow Samsung's instructions for your refrigerator, and if they call for a technician, we can do it. If a panel change reveals a worn hinge or a loose attachment plate, that's where we come in.",
      },
      {
        q: 'My Bespoke door is sagging. Is that a hinge issue?',
        a: 'Usually it is the hinge or the door leveling. We check both, adjust the door height and replace the hinge if it is worn. It is a single-visit job.',
      },
      {
        q: 'Does the AutoFill pitcher work with regular tap water?',
        a: 'Yes — the pitcher fills with filtered water from the same household water line that feeds the refrigerator. No special adapter is needed.',
      },
    ],
  },
  {
    slug: 'french-door-4-door-flex',
    title: 'Samsung French Door & 4-Door FlexZone Repair',
    description:
      'Samsung French Door and 4-Door FlexZone refrigerators are the most common platform we service.',
    longIntro:
      "Samsung French Door and 4-Door FlexZone refrigerators are the platform we see more than any other in the field. They're the largest fraction of the Samsung installed base in our five counties, and they have the most well-documented repair patterns. The standard French Door has two fridge doors over a freezer drawer. The 4-Door French Door adds a FlexZone drawer between them — a full-width refrigerated drawer with four settings from 29°F to 42°F. The 4-Door Flex is a different layout: four doors, with a FlexZone compartment that converts between freezer and fridge and has its own evaporator, fan and defrost heater.\n\nThe most common Samsung French Door call by a wide margin is the ice maker. The fridge-section ice room is known for freezing up. Samsung's service bulletins for 2014–2017 models trace it to air leaking into the ice room through gaps in its liner, a fill tube that sprays water, a failed ice room fan or a blocked drain; the fix is to remove all the ice, seal the gaps, correct the fill tube and replace the fan assembly or ice maker if they have failed. The second-most-common pattern on this platform is the fridge section warming up while the freezer stays cold. These are dual-evaporator refrigerators: when the fridge evaporator ices over, often from a clogged defrost drain, its fan stops moving air — a classic Samsung symptom and a straightforward repair once diagnosed.\n\nFlexZone-specific issues are a drawer or compartment that does not hold its set temperature — the cold-air control on drawer models, the zone's own fan or defrost circuit on 4-Door Flex — and door-open errors on 4-Door Flex models when a lower hinge cover, which carries the magnet for the door sensor, is broken or missing. Both are single-visit fixes when properly diagnosed.",
    commonIssues: [
      'FlexZone drawer or compartment not holding its set temperature',
      'Ice maker freezing up in the fridge-section ice room',
      'Iced-over fridge evaporator causing fridge-side warming (often with 22E)',
      'Water under the crisper drawers from a clogged defrost drain',
      'Door-open alarm with the doors closed (4-Door Flex hinge cover)',
      'Dispenser drips after each use',
    ],
    typicalRepairs: [
      'Ice room defrost and sealing, ice maker or fan assembly replacement',
      'Fridge evaporator defrost and drain repair (Samsung leakage kit)',
      'Defrost heater, sensor, and thermal fuse replacement',
      'FlexZone air control, fan or sensor replacement',
      'Water inlet valve replacement',
      'Door switch or hinge cover replacement',
    ],
    faq: [
      {
        q: "Why do Samsung French Door ice makers fail so often?",
        a: "The ice maker sits in a small cold room inside the warm fridge section. Samsung's service bulletins for 2014–2017 models list what goes wrong: warmer air drawn in through gaps in the ice room liner, a fill tube that sprays water, a failed ice room fan and a blocked drain. The moisture freezes around the ice maker and locks it up. The repair is to remove all the ice, seal the ice room, correct the fill tube and replace the failed parts.",
      },
      {
        q: "What's the difference between French Door and 4-Door FlexZone in terms of repairs?",
        a: 'Mostly identical. A 4-Door French Door adds the FlexZone drawer, which is cooled with a metered amount of cold air; a 4-Door Flex has a convertible zone with its own evaporator, fan and defrost heater. Each adds a couple of failure modes specific to that compartment. Everything else is the same platform.',
      },
      {
        q: 'How long do these refrigerators typically last?',
        a: "That depends on use and upkeep. The ice maker and the defrost system are the parts most often repaired along the way, and those repairs are usually worth doing. For reference, Samsung's U.S. warranty covers the sealed system for 5 years and the digital inverter compressor part for 10.",
      },
    ],
  },
  {
    slug: 'side-by-side',
    title: 'Samsung Side-by-Side Refrigerator Repair',
    description:
      'Samsung side-by-side refrigerators put the freezer on the left and fridge on the right, with the ice maker in the freezer section — in the freezer door itself on In-Door Ice Maker models.',
    longIntro:
      "Samsung side-by-side refrigerators are simpler than the French Door / 4-Door units in some ways and harder in others. Simpler because there's no fridge-section ice room — the ice maker sits in the freezer section, where it is already cold. Harder because the door-mounted dispenser system has more moving parts.\n\nThe most common side-by-side calls in our area are auger motor failures (often jammed by an ice clump), water dispenser drips (worn dispenser solenoid or microswitch), and freezer door not closing flush. The freezer door issue is usually the gasket or the hinge (Samsung has a bulletin on side-by-side freezer gaskets that do not seal at the top hinge corner) — once the door doesn't seal, frost builds up on packaging and the freezer warms slightly. A fresh gasket and a hinge adjustment is a standard 30-minute fix.\n\nDefrost-system faults occur on side-by-side units too. Many of them are single-evaporator designs: one coil in the freezer cools both sides and a damper lets cold air into the fridge, so a frosted freezer coil or a stuck damper shows up as a warm fridge with a cold freezer. Samsung also has a bulletin for frost at the top of the freezer on several side-by-side models, caused by a freezer door gasket that does not seal at the top hinge corner.",
    commonIssues: [
      'Auger motor jammed by an ice clump',
      'Water dispenser drips after each use',
      'Freezer door not closing flush, causing frost buildup',
      'Defrost heater or defrost sensor failure',
      'Compressor noise from worn mounts',
      'Ice and water dispenser microswitch failure',
    ],
    typicalRepairs: [
      'Auger motor replacement',
      'Door gasket replacement',
      'Hinge adjustment or replacement',
      'Defrost heater and defrost sensor replacement',
      'Dispenser solenoid or microswitch replacement',
      'Compressor mount replacement',
    ],
    faq: [
      {
        q: 'My ice maker still works but the dispenser does nothing. Why?',
        a: "Almost always the auger motor or the dispenser microswitch. The ice maker can produce ice but if the auger can't move it to the dispenser chute, nothing comes out. Single-visit fix.",
      },
      {
        q: 'Are side-by-side Samsung fridges more reliable than French Door?',
        a: "They fail in different places. Side-by-side units don't have the fridge-section ice room that freezes up on French Door models, but they have their own patterns: dispenser and auger faults, and frost at the top of the freezer when the freezer door gasket does not seal.",
      },
    ],
  },
  {
    slug: 'top-freezer',
    title: 'Samsung Top-Freezer Refrigerator Repair',
    description:
      'Samsung top-freezer refrigerators are the simplest platform in the lineup, with an automatic ice maker built in or available as a kit depending on the model.',
    longIntro:
      "Samsung top-freezer refrigerators are the simplest platform Samsung makes: no fridge-section ice room and no touchscreen. The RT18M and RT21M models sold in the U.S. still have an electronic control panel with Power Freeze and Power Cool, a freezer that can be switched to fridge mode or turned off, and an automatic ice maker that is built in on some models and an optional kit on others. They're often the model of choice for rental properties and second refrigerators.\n\nThe most common top-freezer call we run is frost buildup on the rear freezer wall — a classic symptom of a defrost system fault. When the defrost heater, its sensor or the board that runs the cycle fails, frost accumulates on the evaporator until airflow is blocked, then the fridge starts warming up. The fix is single-visit and the parts are inexpensive.\n\nThe second pattern is door gasket failure, which shows up as longer compressor run times and frost buildup. Compressor failures are less common; when they do happen on an old unit, replacement usually makes more sense than repair.",
    commonIssues: [
      'Frost buildup on the rear freezer wall',
      'Defrost heater or defrost sensor failure',
      'Door gasket no longer sealing',
      'Ice maker not making ice (on models that have one)',
      'Control panel not changing the temperature',
      'Drain pan cracked or leaking',
    ],
    typicalRepairs: [
      'Defrost heater replacement',
      'Defrost sensor replacement',
      'Control board replacement',
      'Door gasket replacement',
      'Temperature sensor replacement',
      'Drain pan replacement',
    ],
    faq: [
      {
        q: 'My top-freezer is more than 10 years old. Worth fixing?',
        a: "Usually yes for defrost system or gasket repairs — those are inexpensive fixes that buy years of life. Compressor or sealed-system work on a 10+ year unit is the point at which replacement starts to make more sense.",
      },
      {
        q: "I don't have an ice maker on this model. Can I add one?",
        a: "On some models, yes. Samsung's manual for the RT18M and RT21M top-freezers lists an optional automatic ice maker that installs in the freezer and connects to a 1/4-inch water line. Give us the model number and we will tell you whether yours takes the kit.",
      },
    ],
  },
];
