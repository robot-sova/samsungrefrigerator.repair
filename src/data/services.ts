export interface Cause {
  title: string;
  explanation: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  shortDescription: string;
  longIntro: string;
  symptoms: string[];
  commonCauses: string[];
  causes: Cause[];
  repairSteps: string[];
  diyVsCall: string;
  relatedErrorCodes: string[];
  faq: FaqItem[];
}

export const SERVICES: Service[] = [
  {
    slug: 'not-cooling',
    title: 'Samsung Refrigerator Not Cooling Repair',
    h1: 'Samsung Refrigerator Not Cooling? Same-Day Repair',
    metaDescription:
      'Samsung refrigerator not cooling repair across SoCal. Same-day service for fridges that are warm, lukewarm, or losing temperature. Call {PHONE}.',
    shortDescription:
      'Diagnosis and repair when your Samsung fridge stops holding temperature, runs warm, or only the freezer cools.',
    longIntro:
      "A Samsung refrigerator that's no longer cooling is the most common call we run, and on Samsung the most common root cause is not what most homeowners expect. Most often the freezer is still cold, the fridge section is creeping toward room temperature, and the front panel reads normal. That pattern almost always points to a frosted evaporator coil or a stalled fan — not the compressor.\n\nWhere the frost is depends on the design. Most Samsung French Door and 4-Door models are dual-evaporator (Twin Cooling Plus): the fridge has its own coil and fan behind the rear wall of the fridge compartment. When that coil ices over — Samsung's service bulletins point to a clogged defrost drain, an air leak or an incomplete defrost — the ice reaches the fan, airflow stops, and the fridge goes warm while the freezer stays cold, often with a 22E code. On single-evaporator models, including many side-by-sides, one coil in the freezer cools both sides and a damper lets cold air into the fridge; there the wall of frost is behind the rear freezer panel.\n\nThe other common cooling failure on Samsung refrigerators is the evaporator fan motor. It's a small brushless DC motor whose speed the main board monitors: when the blade slows or stops, the board flags a fan error (21E for the freezer fan, 22E for the fridge fan). You'll often hear a faint warble or clicking before it stops completely. Either way, the fix is straightforward when diagnosed correctly. Misdiagnosis (replacing the compressor when it's a $40 sensor) is what costs people money on Samsung repairs.",
    symptoms: [
      'Fridge section is warm but freezer is still cold',
      'Both compartments warm, compressor running constantly',
      'Food in the fridge spoiling within 24-48 hours',
      'Inside temperature display reads higher than the set point',
      'Ice buildup visible on the rear inside wall of the freezer',
      'Cold air no longer felt at the upper vent inside the fridge',
    ],
    commonCauses: [
      'Frosted-over evaporator coil from a defrost-system fault',
      'Failed evaporator fan motor (fridge or freezer)',
      'Sealed-system refrigerant leak',
      'Faulty main control board (PCB)',
      'Damper stuck closed between freezer and fridge (single-evaporator models)',
      'Failed defrost heater, sensor, or thermal fuse',
    ],
    causes: [
      {
        title: 'Frosted-over evaporator coil',
        explanation:
          "On Samsung French Door and 4-Door refrigerators this is by far the most common cause. The defrost cycle stops working or the defrost drain clogs, frost builds up on the evaporator coil, and once it blocks the airflow or reaches the fan the fridge can't cool. On dual-evaporator French Door models the coil that matters is behind the rear wall of the fridge compartment; on single-evaporator models it is behind the rear freezer panel.",
      },
      {
        title: 'Failed evaporator fan motor',
        explanation:
          "The fan that pushes cold air across the evaporator coil. When it fails, no air moves into the fridge section even though refrigerant is cold. Often preceded by a warble or whine.",
      },
      {
        title: 'Sealed-system leak',
        explanation:
          "Less common than frost and fan faults. The telltale sign is an evaporator with no frost, or only a partial frost pattern, while the compressor runs. Opening a system charged with R-134a requires EPA Section 608 certification.",
      },
      {
        title: 'Main control board (PCB)',
        explanation:
          "The board that runs the defrost cycle. When it fails the defrost heater never kicks on, the coil ices, and the fridge stops cooling. Often shows up alongside intermittent error codes.",
      },
      {
        title: 'Damper assembly stuck closed',
        explanation:
          "On single-evaporator models, the motorized flap that controls cold airflow from freezer to fridge. When it sticks closed (or the motor fails) the fridge starves for cold air while the freezer stays cold.",
      },
      {
        title: 'Defrost heater, sensor, or thermal fuse',
        explanation:
          "Any of the three failing breaks the defrost cycle. The thermal fuse or bimetal opens the heater circuit if it overheats.",
      },
    ],
    repairSteps: [
      'Confirm the symptom pattern — fridge warm vs both warm vs intermittent — and check for ice on the rear freezer wall.',
      'Remove the evaporator cover — in the fridge compartment on dual-evaporator models, in the freezer on single-evaporator ones — and inspect the coil. A block of ice confirms a defrost or drain fault.',
      'Test the evaporator fan motor, defrost heater, defrost thermistor, and main board defrost output.',
      'Replace the failed component, restore the panel, and let the unit run a full cycle to verify cold air resumes at the upper fridge vent.',
      'Confirm the temperature is dropping before leaving. Full recovery takes longer: Samsung notes a refrigerator can need up to 28 hours to reach its set temperature.',
    ],
    diyVsCall:
      "If no error code is showing, Samsung's own first step is a power cycle: unplug the fridge or switch it off at the breaker for two minutes, then restore power — it runs a self-test as it restarts and shows a code if it finds a fault. If a code is already showing, leave it on and write it down. Past that, opening the evaporator cover and probing the defrost system is professional work: the heater runs at line voltage, and a misdiagnosis here usually means buying a $400 main board you don't need. If a power cycle didn't fix it, call.",
    relatedErrorCodes: ['5E', '21E', '22E', '84C'],
    faq: [
      {
        q: 'My freezer is fine but the fridge is warm — is the compressor dead?',
        a: "Almost certainly not. That exact pattern is the signature of a frosted evaporator or a stalled fan. The compressor is doing its job — air just isn't moving through the fridge. The fix is usually a defrost heater, a sensor, a drain repair or a fan. Replacing the compressor on this symptom would be a waste.",
      },
      {
        q: 'How long can I keep food in a Samsung fridge that just stopped cooling?',
        a: 'Roughly four hours for the fridge section if you keep the door closed. The freezer holds 24-48 hours if undisturbed. Move perishables to a cooler if the repair will take longer.',
      },
      {
        q: 'Will defrosting it manually fix the problem permanently?',
        a: "No. A manual defrost (unplug, wait 24 hours, plug back in) will usually restore cooling for a few weeks because the coil thaws. But the underlying defrost-cycle fault hasn't been fixed and it will ice up again.",
      },
      {
        q: 'How much does a Samsung not-cooling repair cost?',
        a: 'Diagnostic + a typical defrost-system part is the most common bill. Compressor or sealed-system work is significantly higher. We always quote the exact repair cost on-site before any work starts.',
      },
    ],
  },
  {
    slug: 'ice-maker-repair',
    title: 'Samsung Ice Maker Repair',
    h1: 'Samsung Ice Maker Repair: Stop the Freeze-Ups, Leaks, and No-Ice Days',
    metaDescription:
      'Samsung ice maker repair for French Door, Family Hub, and side-by-side models. Fix freeze-ups, no ice, leaks, and 8E/39E errors. Call {PHONE}.',
    shortDescription:
      'Specialized repair for the troublesome Samsung French Door ice maker — freeze-ups, no ice production, leaks, and ice maker error codes.',
    longIntro:
      "If you own a Samsung French Door refrigerator, the ice maker is the part most likely to need service. Samsung has issued service bulletins on the fridge-section ice rooms of its 2014–2017 French Door models for exactly this: moisture gets into the ice compartment, freezes around the ice maker and the auger, and the whole thing locks up. Symptoms range from no ice production to small-cube production to a slab of ice you can't pry out.\n\nThe second-most-common Samsung ice maker call is an ice maker code on the panel — 8E or 14E for the ice maker sensor, 39E for an ice maker function error, 40E for the ice room fan. Those point at the ice maker assembly, its wiring or the fan. The third pattern is leaks: water dripping from the dispenser, water under the ice bucket, or pooling in the freezer floor. The leak source is usually the fill tube, the inlet valve, a cracked ice bucket or a frozen ice room drain.\n\nThe good news is that Samsung has published the repair: remove every trace of ice from the ice room, seal the gaps in its liner with Samsung's sealant, set the fill tube correctly, fit the Y-clip to the cooling pipe, and replace the fan assembly or the ice maker if they have failed. Done completely, it is a same-visit job. We carry the parts on the truck for the most-affected model series.",
    symptoms: [
      'Ice maker producing no ice',
      'Ice cubes are small, hollow, or stuck together in a clump',
      'Ice maker compartment iced over so the bucket will not slide out',
      'Water leaking from the dispenser line into the door',
      'Water pooling under the ice bucket inside the freezer',
      'Loud grinding or knocking from the ice maker auger',
      '8E, 14E, 39E or 40E error code on the panel',
    ],
    commonCauses: [
      'Ice room fan failure (40E)',
      'Frosted-over ice maker from air leaking into the ice room',
      'Auger motor failure',
      'Clogged or kinked water line',
      'Failed water inlet valve',
      'Ice maker thermistor failure (8E / 14E)',
    ],
    causes: [
      {
        title: 'Ice room frost (the well-known Samsung issue)',
        explanation:
          "Warmer air from the fridge section is drawn into the ice compartment through gaps in the ice room liner, and the moisture freezes around the ice maker until it is encased in frost. Samsung's service bulletin on it covers French Door models produced from 2014 to September 2017.",
      },
      {
        title: 'Fill tube spraying water',
        explanation:
          "The water line is pushed too far into the ice maker's fill tube fitting, so water splashes out during the fill, settles on the ice maker and turns to frost. Samsung lists it as the first thing to check on a frosted ice maker.",
      },
      {
        title: 'Ice maker thermistor failure (8E / 14E)',
        explanation:
          "The temperature sensor that times the harvest cycle. An open or shorted sensor shows as 8E (14E on some fridge-section ice makers), and the ice maker stops harvesting.",
      },
      {
        title: 'Auger motor failure',
        explanation:
          "The motor that pushes cubes from the bucket into the dispenser chute. When it fails or jams against an ice clump, you get loud grinding and no dispensing. On French Door models the same assembly carries the ice room fan; when that fan stops, condensation forms under the ice maker.",
      },
      {
        title: 'Failed water inlet valve',
        explanation:
          "The valve that lets water into the fill tube. When it sticks open you get a slow leak; when it fails closed you get no ice at all and often no dispensed water either.",
      },
      {
        title: 'Cracked ice bucket or blocked ice room drain',
        explanation:
          "A cracked ice bucket leaks meltwater, and a frozen or clogged drain tube lets water back up into the ice room and freeze. Samsung's repair procedure checks both.",
      },
    ],
    repairSteps: [
      'Confirm the symptom — no ice, freeze-up, leak, or error code — and pull the ice bucket to inspect.',
      'For freeze-ups: remove all ice from the ice room with a steamer, seal the gaps in the ice room, check the fill tube and the drain, and replace the fan assembly or ice maker if they have failed.',
      'For 8E / 14E codes: test the ice maker sensor circuit, replace the ice maker if its sensor has failed, and confirm the code is gone.',
      'For leaks: trace the leak path back to the inlet valve, fill tube, ice bucket or drain and repair the failed part.',
      'Run a manual harvest cycle and watch a full fill-freeze-harvest sequence before closing the visit.',
    ],
    diyVsCall:
      "Don't thaw a frosted ice maker with a hair dryer or heat gun: Samsung's service bulletin warns that they can melt the plastic liner. Thawing alone also doesn't last — the frost returns until its cause is fixed. Resetting the ice maker via the front panel is harmless and worth trying. Anything beyond that — opening the duct, replacing sensors, swapping the assembly — is what we do every day, and the Samsung-specific parts are not stocked at typical big-box stores.",
    relatedErrorCodes: ['8E'],
    faq: [
      {
        q: 'My ice maker is frozen solid and the fridge is only two years old. Is this normal?',
        a: "Sadly yes — it's the most common Samsung complaint we see. Samsung's own service bulletins describe it: warmer air gets into the ice room through gaps in its liner, or the fill tube sprays water, and the moisture freezes around the ice maker. The fix is to remove all the ice, seal the ice room, correct the fill tube and replace any failed parts.",
      },
      {
        q: "Should I just buy a countertop ice maker?",
        a: "It's a valid escape hatch, but a complete repair by Samsung's procedure — all the ice removed, the ice room sealed, the fill tube and fan corrected — usually holds. We'll tell you on the visit which is the better call for your specific unit.",
      },
      {
        q: 'How long does the repair take?',
        a: 'A frozen-up ice maker repair is typically a single visit, 60-90 minutes, including the thaw, sealing the ice room and any replacement parts. We carry the parts on the truck for the most-affected models.',
      },
      {
        q: 'My panel shows 8E. Is it safe to keep using the fridge?',
        a: 'Yes — 8E is an ice maker sensor error and does not stop the fridge from cooling. Turn off the ice maker via the panel until we can repair it.',
      },
    ],
  },
  {
    slug: 'water-leak',
    title: 'Samsung Refrigerator Water Leak Repair',
    h1: 'Samsung Refrigerator Leaking Water? We Find the Source',
    metaDescription:
      'Stop water leaks under or inside your Samsung refrigerator. We diagnose drain blockages, dispenser leaks, and ice maker leaks. Call {PHONE}.',
    shortDescription:
      'Water on the floor, ice on the freezer floor, or puddles in the produce drawers — we trace the leak to its source.',
    longIntro:
      "Water from a Samsung refrigerator usually comes from one of four sources, and the location of the puddle tells us which one. Water on the floor in front of the unit is almost always the dispenser line, the inlet valve, or — on French Door models — the icemaker fill tube. Water inside the fridge, pooling in the produce drawers, is the defrost drain backing up. An ice sheet on the freezer floor is the same defrost-drain problem, just frozen. Water behind the unit is the supply line itself.\n\nSamsung has a service bulletin and a repair kit for this on its dual-evaporator French Door and bottom-freezer models. The drain tube under the evaporator ends in a rubber duck-bill valve that clogs with debris. Defrost water backs up and freezes in the drain pan under the coil, and at every defrost the overflow runs down under the crisper drawers. Melting the ice only buys time: it comes back until the drain is cleared end to end and the drain tubes and the heater's drain clip are replaced with the updated parts from Samsung's kit.\n\nWe diagnose leaks by location first, then by tracing the water path back. The actual repair is rarely complicated — but skipping the diagnosis and replacing the wrong part is expensive and the leak comes back.",
    symptoms: [
      'Water pooling on the floor in front of or under the fridge',
      'Ice sheet building up on the freezer floor',
      'Water in the bottom of the produce drawers',
      'Drips from the water dispenser between uses',
      'Damp insulation around the door frame',
      'Water behind the unit (supply line area)',
    ],
    commonCauses: [
      'Frozen or clogged defrost drain tube (Twin Cooling models)',
      'Cracked water inlet valve',
      'Failed water filter housing or O-ring',
      'Damaged or punctured water supply line',
      'Cracked drain pan',
      'Ice maker fill tube out of position',
    ],
    causes: [
      {
        title: 'Defrost drain clog',
        explanation:
          "The most common Samsung leak. The drain under the evaporator clogs with debris at its rubber duck-bill valve, the water backs up and freezes, and meltwater overflows at each defrost. Symptoms: water under the crisper drawers when it is the fridge-side drain, a sheet of ice on the freezer floor when it is the freezer-side drain.",
      },
      {
        title: 'Cracked water inlet valve',
        explanation:
          "The solenoid valve that controls water flow into the dispenser and ice maker. When it cracks (or the body splits at a connection point) it leaks behind the unit, often onto the floor.",
      },
      {
        title: 'Failed water filter housing or O-ring',
        explanation:
          "The filter seals in its housing with O-rings, and a worn O-ring or a filter that is not fully locked in drips. Symptoms: slow drip from the housing area, often noticed when changing the filter. Samsung's service tip on its twist-lock filter housing adds that third-party filters can leave the locking collar out of position, so the next filter will not seat.",
      },
      {
        title: 'Damaged supply line',
        explanation:
          "The 1/4-inch line from the wall valve to the back of the fridge can pinch behind the unit when the fridge is pushed back, or split at the compression fitting.",
      },
      {
        title: 'Cracked drain pan',
        explanation:
          "The plastic pan under the unit that catches defrost water. On older units it cracks; meltwater drips onto the floor instead of evaporating off the compressor.",
      },
      {
        title: 'Ice maker fill tube out of position',
        explanation:
          "On French Door units the water line pushes into the ice maker's fill tube from the back of the cabinet. Inserted too far, it sprays water during the fill; together with gaps in the ice room, that ends up as water under the crispers or running down the left wall of the fridge.",
      },
    ],
    repairSteps: [
      'Locate the leak: floor in front, inside the fridge, ice on freezer floor, or behind the unit.',
      'For water under the crispers or ice on the freezer floor: melt the ice, clear the defrost drain end to end, and fit the updated drain tubes and heater drain clip from the Samsung leakage kit on dual-evaporator models.',
      'For dispenser drips: check the water inlet valve seat and replace if cracked.',
      'For under-unit leaks: inspect supply line, filter housing, and drain pan in that order.',
      'Run the dispenser, ice maker, and a defrost cycle to confirm the leak does not return.',
    ],
    diyVsCall:
      "If the leak is the supply line at the wall valve, that's a tighten-the-fitting fix you can handle. If it's a clogged defrost drain, the proper fix involves removing the evaporator cover, clearing the drain and fitting the updated drain parts — call. Don't keep mopping ice off the freezer floor for months; the underlying drain issue eventually causes warm-fridge problems too.",
    relatedErrorCodes: [],
    faq: [
      {
        q: 'There is ice forming on my freezer floor every couple of weeks. Is that the same problem?',
        a: 'Yes — it is the defrost drain backing up. Meltwater from the defrost cycle has nowhere to go, freezes into a sheet on the floor, and the cycle repeats. Until the drain is cleared and the updated drain parts are fitted, it will keep coming back.',
      },
      {
        q: 'Can I just shut off the water supply to stop the leak?',
        a: "If the leak is at the supply line, valve, or ice maker — yes, that stops it temporarily. If it's a defrost drain leak, no, that water comes from the defrost cycle and shutting off the supply does nothing.",
      },
      {
        q: 'Will a leak damage the fridge if I leave it for a week?',
        a: 'A small drip — not in a week. A constant flow — yes, the floor and the cabinet bottom can warp. Place a towel and call us; same-day visits are usually available for active leaks.',
      },
    ],
  },
  {
    slug: 'freezer-not-freezing',
    title: 'Samsung Freezer Not Freezing Repair',
    h1: 'Samsung Freezer Not Freezing? Diagnosis and Repair',
    metaDescription:
      'Fix Samsung freezers that are too warm, soft-freezing food, or letting ice cream melt. Same-day Samsung freezer repair. Call {PHONE}.',
    shortDescription:
      'Repair for Samsung freezers that no longer hold zero degrees — soft ice cream, frost-free food, or rising freezer temperature.',
    longIntro:
      "When the freezer side of a Samsung refrigerator stops freezing properly, the failure is almost always one of three things — airflow, sealed system, or controls. The trick is figuring out which without throwing parts at it. Soft ice cream and partially-thawed frozen food point to a freezer that is running well above 0°F. That kind of moderate-warm condition is usually airflow: failed evaporator fan, iced-over coil from a defrost fault, or a door that no longer seals. A freezer that's at or near room temperature points to either a compressor failure or a sealed-system leak.\n\nThe other Samsung-specific pattern is the FlexZone not holding its set temperature. On 4-Door French Door models the FlexZone is a refrigerated drawer fed with a metered amount of cold air; on 4-Door Flex models it is a convertible compartment with its own evaporator, fan and defrost heater. Either way it can drift warm while the rest of the freezer is fine. Worth checking if your model has one.\n\nWe diagnose with a thermometer on a real shelf, not the panel readout. The panel shows the set point and a sensor reading; the actual food temperature is what matters, and it's not always the same.",
    symptoms: [
      'Ice cream is soft or melting',
      'Frozen food is partially thawed',
      'Frost building up on packaging instead of in the freezer walls',
      'Freezer temperature display rising',
      'Compressor running but no cold air in the freezer',
      'FlexZone drawer not holding its set temperature',
    ],
    commonCauses: [
      'Failed evaporator fan motor',
      'Defrost heater or thermistor failure',
      'Iced-over evaporator coil',
      'Sealed-system leak',
      'Door gasket no longer sealing',
      'FlexZone air control, fan or sensor failure',
    ],
    causes: [
      {
        title: 'Failed evaporator fan motor',
        explanation:
          "Without the fan blowing across the cold coil, the freezer can't get cold even though refrigerant is flowing. Often preceded by a noise change.",
      },
      {
        title: 'Defrost system fault',
        explanation:
          "Same root cause as the not-cooling issue — when the defrost cycle fails, ice builds on the evaporator coil, blocks airflow, and the freezer warms up.",
      },
      {
        title: 'Sealed-system leak',
        explanation:
          "Refrigerant leak somewhere in the closed loop. The compressor will run constantly but produce minimal cold. Opening a system charged with R-134a requires EPA Section 608 certification.",
      },
      {
        title: 'Door gasket failure',
        explanation:
          "A torn or warped freezer gasket lets warm air in. Symptoms: frost on packaging, condensation around the door, longer compressor run times.",
      },
      {
        title: 'FlexZone air control, fan or sensor',
        explanation:
          "A FlexZone drawer is cooled through its own air control; a 4-Door Flex convertible zone has its own evaporator, fan and defrost heater. A fault in either leaves a warm FlexZone with a normal main freezer.",
      },
      {
        title: 'Compressor failure',
        explanation:
          "The least common cause, but always possible. Compressor humming without cooling, or no compressor sound at all.",
      },
    ],
    repairSteps: [
      'Place a thermometer on a freezer shelf and verify actual temperature vs panel set point.',
      'Listen for the evaporator fan and the compressor. Silent compressor or fan is a clear failure.',
      'Inspect the door gasket and check for visible frost on packaging.',
      'Pull the rear freezer panel and inspect the evaporator coil for ice buildup.',
      'Replace the failed component, restore the panel, and verify the freezer temperature is dropping before we leave.',
    ],
    diyVsCall:
      "Cleaning the door gasket with a damp cloth and dish soap is a fine DIY tune-up — sometimes that's the entire fix. Past that, the freezer compartment requires panel removal and electrical testing, which is not a typical DIY job.",
    relatedErrorCodes: ['21E', '1E'],
    faq: [
      {
        q: 'My freezer is at 20°F but the display says 0°F. Why?',
        a: "The display shows the set point and a sensor reading. If the freezer thermistor (sensor) has drifted, the panel can read 0°F while the actual air is 20°F. Replacing the thermistor is a common fix for this exact symptom.",
      },
      {
        q: 'How long should a Samsung freezer take to refreeze after a power outage?',
        a: "Samsung's own guidance: within about three hours of restarting you should be able to tell the temperature is dropping, and a refrigerator can take up to 28 hours to reach its set temperature with the doors kept closed. If nothing has changed after a few hours, something failed — call.",
      },
      {
        q: 'Is it worth fixing a 10-year-old Samsung freezer?',
        a: 'Depends on the failure. Defrost system, fan, sensor — yes, those are reasonable. Compressor or sealed-system on a 10-year-old unit is usually the point at which replacement makes more sense. We give you the math on the visit.',
      },
    ],
  },
  {
    slug: 'compressor-repair',
    title: 'Samsung Refrigerator Compressor Repair',
    h1: 'Samsung Digital Inverter Compressor Repair',
    metaDescription:
      'Samsung compressor repair and replacement, including digital inverter compressors. Diagnosis, parts, and labor. Call {PHONE}.',
    shortDescription:
      'Diagnose compressor start failures, noisy compressors, and dead compressors on Samsung refrigerators — including digital inverter models.',
    longIntro:
      "Samsung uses a digital inverter compressor on most modern refrigerators. The inverter board feeds the compressor a variable-frequency drive signal, so the compressor speeds up or slows down depending on cooling demand instead of cycling on and off. It's quieter and more efficient than a fixed-speed compressor, but it adds a failure mode — when the inverter board fails, the compressor doesn't run, and the symptom looks identical to a dead compressor.\n\nThe code that usually tells you something is wrong is 84C — Samsung's compressor lock code. It can mean the inverter board is failing, the compressor is locked or failing, the wiring between them is open, or (occasionally) the supply voltage is low. The diagnostic order matters: test the inverter board first, then the compressor, because the board is the cheaper part and Samsung's checklist for 84C includes it along with the input voltage.\n\nWhen the compressor itself has failed, the math gets harder. Compressor + sealed-system labor is one of the most expensive refrigerator repairs. On a unit that's six years old or less and otherwise sound, it's usually worth it. On an older unit, replacement of the whole fridge often makes more sense — and we'll tell you that honestly on the visit.",
    symptoms: [
      'Compressor clicks on, then shuts off after a few seconds',
      'Loud humming or buzzing from the back of the fridge',
      'No cooling at all in either compartment',
      'Compressor is hot to the touch but not running',
      '84C error code on the panel',
      'Fridge tripping the breaker when it tries to start',
    ],
    commonCauses: [
      'Failed inverter board (digital inverter models)',
      'Compressor start relay or capacitor',
      'Compressor motor windings open or shorted',
      'Refrigerant overcharge or undercharge',
      'Restricted condenser airflow causing thermal shutdown',
      'Voltage drop on a shared circuit',
    ],
    causes: [
      {
        title: 'Failed inverter board',
        explanation:
          "A common 84C cause. Symptoms: 84C, no compressor noise, panel and lights work normally.",
      },
      {
        title: 'Failed compressor',
        explanation:
          "Always possible. Symptoms: hot compressor body, persistent buzzing without start, sometimes a tripped breaker.",
      },
      {
        title: 'Start relay or capacitor (older non-inverter Samsung models)',
        explanation:
          "On a digital inverter model the inverter board starts and drives the compressor, so there is no start relay to replace. A start relay only applies to a conventional fixed-speed compressor.",
      },
      {
        title: 'Refrigerant charge issue',
        explanation:
          "Overcharge or undercharge from a previous service can cause the compressor to overheat and shut down. Diagnosed with sealed-system pressure readings.",
      },
      {
        title: 'Restricted condenser airflow',
        explanation:
          "Dust mat behind the unit, or a built-in installation with no clearance for airflow. The compressor overheats and the thermal overload trips it offline.",
      },
      {
        title: 'Voltage drop on a shared circuit',
        explanation:
          "Refrigerator on the same circuit as a microwave or space heater. When the supply sags, the inverter board can refuse to run the compressor: Samsung's service data flags a low-voltage error at about 106 V AC or below.",
      },
    ],
    repairSteps: [
      'Verify the breaker is fully on and the unit is on its own circuit, not shared with high-draw appliances.',
      'Pull the rear access panel and inspect the inverter board for visible damage (burn marks, swollen capacitors).',
      'Test the inverter board output — if it is not driving the compressor, replace it.',
      'If the inverter board is good, test the compressor windings for continuity and resistance to ground.',
      'On a confirmed bad compressor, present the cost of compressor + sealed-system labor vs. unit replacement before proceeding.',
    ],
    diyVsCall:
      "Verifying the unit has its own circuit and pulling out from the wall to clear the condenser coil — both safe DIY tasks that occasionally fix a thermal-shutdown issue. Anything beyond that requires testing high-voltage components and, for the compressor itself, sealed-system work: on units charged with R-134a that legally requires EPA Section 608 certification, and the R-600a used in other Samsung units is flammable.",
    relatedErrorCodes: ['84C'],
    faq: [
      {
        q: 'My panel shows 84C. Is the compressor dead?',
        a: 'Not necessarily. Samsung lists the inverter board and the input voltage alongside the compressor for this code. The board is the cheaper part, so we always test it first.',
      },
      {
        q: 'How long does a compressor replacement take?',
        a: 'Typically a half-day on-site for a compressor swap, plus the recharge. Often we order the compressor on the diagnostic visit and complete the work on a follow-up.',
      },
      {
        q: 'Is a Samsung digital inverter compressor under warranty?',
        a: "Samsung's U.S. limited warranty covers the digital inverter compressor for 10 years on the part and 5 years on labor, and the sealed system for 5 years parts and labor. Warranty repairs go through Samsung's own service network, not through us, so if your unit is inside those terms, call Samsung first. Have your model and serial number ready and we will tell you whether it is worth that call.",
      },
      {
        q: 'Should I replace a 12-year-old fridge instead of fixing the compressor?',
        a: "Usually yes. Compressor + sealed-system labor on a 12-year-old unit is a significant fraction of a new fridge, and the rest of the components have aged at the same rate. We'll give you both numbers and let you decide.",
      },
    ],
  },
  {
    slug: 'control-board-repair',
    title: 'Samsung Refrigerator Control Board Repair',
    h1: 'Samsung Refrigerator Control Board Repair & Replacement',
    metaDescription:
      'Samsung main PCB and display board repair. Fix communication errors, dead displays, and erratic temperature behavior. Call {PHONE}.',
    shortDescription:
      'Replace failed main control boards (PCBs) and display boards causing communication errors, dead panels, and erratic behavior.',
    longIntro:
      "Samsung refrigerators have at least two control boards — the main PCB and the display/control board behind the front panel — and inverter models add a separate inverter board for the compressor. They communicate over a low-voltage data bus, and when communication fails (41C, PC ER) the panel becomes unreliable even though cooling may continue. Most calls in this category fall into one of three buckets: a dead panel, intermittent error codes, or symptoms where the fridge keeps doing something the panel says it shouldn't (compressor running while in Power Cool off, fans cycling oddly).\n\nDiagnostically, board failures are tricky because the symptoms can mimic sensor or motor failures. We always test the suspected sensor or motor first — boards are the expensive replacement and we don't want to swap one when the actual failure is a $30 thermistor reporting nonsense. When the board really is the culprit, replacement is usually a 60-90 minute job, including any setup the new board needs for the model.\n\nA particular Samsung-specific pattern: power surges. Samsung's own code list ties several faults to power events: voltage and compressor-current errors after a surge or brownout, and communication errors after a surge. A nearby lightning strike or a grid event can damage more than one board at once. Surge protection on the dedicated fridge circuit is not paranoid; we recommend it routinely.",
    symptoms: [
      'Display panel is dead or showing garbled characters',
      'Communication error codes (41C, PC ER)',
      'Temperature settings reset themselves',
      'Compressor or fan running on the wrong cycle',
      'Touch buttons unresponsive',
      'Multiple unrelated symptoms appearing at once after a storm',
    ],
    commonCauses: [
      'Failed main PCB',
      'Failed display board behind the front panel',
      'Loose or damaged wire harness between display and main board',
      'Surge or voltage spike damage',
      'Moisture intrusion into the control board housing',
      'Failed door switch reporting wrong state to the board',
    ],
    causes: [
      {
        title: 'Main PCB failure',
        explanation:
          "The board that runs the cooling cycle, defrost timing, and ice maker. Symptoms: erratic cooling, multiple error codes at once, defrost system not running.",
      },
      {
        title: 'Display board failure',
        explanation:
          "The board behind the front panel. Symptoms: dead or garbled display, unresponsive touch buttons, panel resets itself.",
      },
      {
        title: 'Communication failure (41C, PC ER)',
        explanation:
          "The data link between main PCB and display board. Often caused by a loose or damaged wire harness connector above the door or in the hinge, sometimes by a failed board. On Family Hub models Samsung also ties 41C to out-of-date software.",
      },
      {
        title: 'Surge damage',
        explanation:
          "Lightning, power-grid spike, or a nearby high-current load (welder, AC startup). Often takes out multiple boards at once. Surge protector on the fridge circuit is the prevention.",
      },
      {
        title: 'Moisture intrusion',
        explanation:
          "Water reaching a control board or its connectors — from a leak or heavy condensation — corrodes them over time. We check for it whenever a board has failed.",
      },
      {
        title: 'Wrong-state sensor input',
        explanation:
          "A failed door switch or thermistor reports nonsense to the board, and the board responds with what looks like erratic behavior. Always rule out the simple input failure first.",
      },
    ],
    repairSteps: [
      'Reproduce the failure — code, dead panel, wrong cycle behavior — and document what works and what does not.',
      'Test the obvious sensor or switch inputs that could mimic a board failure (door switches, thermistors).',
      'For 41C / PC ER: reseat the wire harness connector above the door, inspect the wiring through the hinge, then test the data line at the main board.',
      'Replace the failed board and complete any setup it needs for the model.',
      'Verify all panel functions, run a defrost cycle, and confirm the original symptom is gone before closing.',
    ],
    diyVsCall:
      "If no code is showing, a two-minute power cycle is Samsung's own first step; if a code is showing, write it down first. For PC ER, Samsung's fix is to switch off power and reconnect the wire harness connector above the door. Past that — opening the back of the unit and probing high-voltage circuits — is what we do every day, and the boards themselves are not always available at retail.",
    relatedErrorCodes: ['41C', 'PC ER'],
    faq: [
      {
        q: 'My display went dark but the fridge is still cooling. Is that the board?',
        a: "Usually yes — that's a classic display board failure. Cooling continues because the main PCB is independent. Replacement is typically a single visit.",
      },
      {
        q: 'I keep seeing 41C come and go. Is it safe to ignore?',
        a: "Cooling-wise, yes. But the underlying communication issue means you can't trust panel settings (Power Cool, ice maker on/off, temperature changes). We'd recommend addressing it within a couple of weeks rather than living with it.",
      },
      {
        q: 'Will a surge protector prevent this in the future?',
        a: 'A whole-house surge protector at the panel, plus a dedicated point-of-use protector on the fridge circuit, will catch most damaging spikes. Not paranoid — recommended.',
      },
    ],
  },
  {
    slug: 'door-seal-repair',
    title: 'Samsung Refrigerator Door Seal & Gasket Repair',
    h1: 'Samsung Refrigerator Door Seal Replacement',
    metaDescription:
      'Replace torn, warped, or moldy Samsung refrigerator door gaskets. Stop frost buildup and energy waste. Call {PHONE}.',
    shortDescription:
      'Replace damaged door gaskets that cause frost buildup, condensation, and forced compressor cycling.',
    longIntro:
      "A failed door gasket on a Samsung refrigerator is one of the few problems that gets steadily worse without ever making the fridge stop working entirely. Warm humid air leaks past the gasket continuously, the cooling system runs longer to compensate, frost builds up where it shouldn't, and the energy bill creeps up. Most homeowners notice the symptom (frost on the inside ceiling, water in the produce drawers, ice on the freezer floor) before they connect it to a torn or warped gasket.\n\nSamsung door gaskets are magnetic: a magnet strip inside the gasket pulls it against the cabinet and the seal forms. They fail in three ways: the gasket itself tears (usually at a corner from heavy door pulls), the magnet weakens and the seal stops forming reliably, or the gasket warps from a previous frost event and no longer sits flat. Less commonly, the door alignment shifts (loose hinges) and even a perfect gasket can't seal because the door sits crooked.\n\nReplacement is straightforward — about a 30-minute job per door, and we carry the common Samsung gasket profiles on the truck. The trickier work is on door alignment when the hinges have worn; that needs more time but is also a one-visit fix.",
    symptoms: [
      'Visible gap between door and cabinet when closed',
      'Frost or condensation around the door edge',
      'Door drifts open after being closed',
      'Mold or staining on the gasket itself',
      'Higher-than-normal compressor run time',
      'Frost on the inside ceiling of the fridge',
    ],
    commonCauses: [
      'Gasket torn at the corner from heavy door pulls',
      'Magnetic strip inside the gasket has weakened',
      'Door alignment shifted (hinges loose or worn)',
      'Door or liner out of shape so the gasket cannot seat',
      'Gasket lifting away from the door',
      'Mold growth weakening the gasket material',
    ],
    causes: [
      {
        title: 'Gasket torn at the corner',
        explanation:
          "The most common failure point. Years of pulling the door open at the corner causes the gasket material to fatigue and split. Visible if you flex the corner.",
      },
      {
        title: 'Weakened magnetic strip',
        explanation:
          "The magnet inside the gasket loses pull over time. The gasket looks fine but no longer pulls into the cabinet flange. Symptoms: door drifts open, frost on inside ceiling.",
      },
      {
        title: 'Door alignment shift',
        explanation:
          "Hinges wear, the door sits slightly crooked, and even a new gasket can't seal. Diagnosed by checking gap consistency around all four sides with the door closed.",
      },
      {
        title: 'Door or liner out of shape',
        explanation:
          "Sometimes the gasket is fine and the surface is not. Samsung service bulletins describe side-by-side freezer doors deformed at the top hinge corner and French Door freezer drawers held open by a bowed liner. Both let warm air in and frost the top of the freezer, and both are fixed with a specific updated part.",
      },
      {
        title: 'Gasket lifting from the door',
        explanation:
          "A gasket that has pulled away from the door along part of its length no longer seals there. If it will not seat back and stay, replacement is the right call.",
      },
      {
        title: 'Mold growth',
        explanation:
          "Surface mold wipes off with a damp cloth and dish soap — Samsung recommends cleaning the seals about once a month. If the staining is deep inside the gasket folds and the gasket feels soft or breaks easily, replace it.",
      },
    ],
    repairSteps: [
      'Visual inspection of all four sides of the door for visible tears, gaps, or compression marks.',
      'Dollar-bill test: close the door on a bill and try to pull it out. Easy pull = gasket failure at that location.',
      'Check door alignment — measure gap consistency around the perimeter with the door closed.',
      'Replace the gasket (or gaskets — French Door units have two), seating it fully all the way around.',
      'Verify the seal with a fresh dollar-bill test on all four sides and watch the door close-and-stay-closed.',
    ],
    diyVsCall:
      "If you're handy and the gasket profile is in stock, gasket replacement is doable. The trick is getting the right profile (Samsung uses several depending on model and door), seating it consistently, and adjusting hinges if the door has shifted. We carry common profiles and tools; if you'd rather pay someone, this is a quick visit.",
    relatedErrorCodes: [],
    faq: [
      {
        q: 'How do I know if my gasket is bad without taking it apart?',
        a: "Close the door on a dollar bill and try to pull it out. If it slides out with no resistance, the gasket isn't sealing at that spot. Walk it around the perimeter. If a spot fails, clean the seal and test again — Samsung's own guide says the same — and if it still fails, the gasket needs replacement.",
      },
      {
        q: 'Can mold on the gasket make us sick?',
        a: 'Surface mold on a refrigerator gasket is a hygiene issue more than a health one for most people, but if the mold has penetrated the gasket itself the only fix is replacement. Cleaning at that point is not effective.',
      },
      {
        q: 'How long do Samsung gaskets last?',
        a: 'There is no fixed figure — it depends on use. Kids, frequent door pulls and hot kitchens shorten it. Clean the seals regularly, and replace a gasket when it still fails the dollar-bill test after cleaning.',
      },
    ],
  },
  {
    slug: 'noisy-refrigerator',
    title: 'Samsung Refrigerator Noise Repair',
    h1: 'Samsung Refrigerator Making Noise? Find the Source',
    metaDescription:
      'Stop buzzing, knocking, clicking, and grinding noises from your Samsung refrigerator. Same-day diagnosis. Call {PHONE}.',
    shortDescription:
      'Identify and silence the source of buzzing, clicking, grinding, or knocking from your Samsung refrigerator.',
    longIntro:
      "Refrigerator noises map cleanly to specific failed parts, and on Samsung the matching is consistent enough that we can usually narrow it down before opening the unit. A loud buzz from the back is the inverter compressor working hard or the inverter board itself failing. A clicking sound every few minutes is usually a relay or a damper cycling. A loud pop or bang once or twice a day is usually the fridge evaporator's drain pan expanding and contracting between cooling and defrost — Samsung documents it and cures it with a foam pad behind the pan. Grinding or scraping inside the freezer is a fan blade hitting an ice buildup. Knocking when the compressor cycles on is worn compressor mounting grommets. A high-pitched whine usually comes from a fan motor.\n\nWhat noise is not, on a Samsung refrigerator, is something you can ignore and hope it stops. Most of these noises are early warnings of a bigger failure. The whining fan eventually seizes (then the freezer warms up). The clicking relay eventually gets stuck (then the compressor never starts). The grinding ice fan eventually breaks the blade off (then no airflow). Diagnosing the noise early and replacing the failing part is far cheaper than waiting for the cascading failure.\n\nWe'll typically arrive, listen for a few cycles, isolate the source, and quote the repair on the spot. Most noise repairs are single-visit jobs.",
    symptoms: [
      'Loud buzzing or humming from the back',
      'Clicking sound every few minutes',
      'Grinding or scraping from inside the freezer',
      'Knocking sound when the compressor cycles on',
      'High-pitched whining from a fan',
      'Rattling that comes and goes',
    ],
    commonCauses: [
      'Evaporator or condenser fan blade hitting an ice buildup',
      'Worn compressor mounting grommets',
      'Failing inverter board',
      'Loose drain pan vibrating against the cabinet',
      'Ice maker auger motor straining against frozen ice',
      'Relay clicking repeatedly',
    ],
    causes: [
      {
        title: 'Fan blade hitting ice',
        explanation:
          "Most common cause of grinding inside the freezer. The evaporator fan blade contacts an ice buildup behind the rear panel. Often paired with reduced cooling.",
      },
      {
        title: 'Worn compressor mounts',
        explanation:
          "Rubber grommets that isolate the compressor from the frame harden and crack with age. Symptoms: knocking on compressor start, increased vibration transferring to the floor.",
      },
      {
        title: 'Failing inverter board',
        explanation:
          "A loud, constant buzz or hum from the compressor area that was not there before can come from the inverter board or from the compressor it drives. It takes testing under load to tell which.",
      },
      {
        title: 'Loose drain pan',
        explanation:
          "The plastic pan under the unit can shift and rattle against the chassis when the compressor runs. Easy fix once located.",
      },
      {
        title: 'Ice maker auger straining',
        explanation:
          "When the ice in the bucket clumps together, the auger motor strains and groans. Symptoms: noise from the door, often paired with no ice dispensing.",
      },
      {
        title: 'Relay clicking',
        explanation:
          "Loud, repeated clicks every few seconds usually indicate a relay trying to engage and failing. Symptoms: clicking, often paired with a non-starting compressor.",
      },
    ],
    repairSteps: [
      'Listen through a full cycle — compressor on, compressor off, defrost cycle if it triggers — and isolate when the noise occurs.',
      'For grinding inside the freezer: pull the rear panel and check for ice on the fan blade.',
      'For loud buzzing: inspect the inverter board for visible damage and test under load.',
      'For knocking on start: inspect compressor mounts and tighten or replace grommets.',
      'Verify the noise is gone through a complete cycle before closing the visit.',
    ],
    diyVsCall:
      "Pulling the unit out from the wall and checking for a loose drain pan or rattling object on top of the fridge is fair DIY. Anything inside the freezer, the back of the unit, or the door is professional work — partly because the parts aren't easy to source and partly because the diagnosis is faster when you've heard the noise a hundred times before.",
    relatedErrorCodes: [],
    faq: [
      {
        q: 'Is a buzzing fridge dangerous?',
        a: "Not in the short term, but a new, constant loud buzz from the back can come from the inverter board or from the compressor it drives, and it takes testing to tell which. A failing board eventually stops driving the compressor and the unit stops cooling. Address it within a couple of weeks rather than waiting.",
      },
      {
        q: 'Can I tighten the compressor mounts myself?',
        a: "Theoretically yes — they're accessible from the back. Practically, the new grommets need the right Samsung-spec parts and the compressor has to be lifted slightly to clear them. Doable for a confident DIYer; quick for us.",
      },
      {
        q: 'The noise stops when I open the door. What does that mean?',
        a: "That points at a fan. Samsung's door switches stop the evaporator fans while a door is open, so a noise that stops the moment you open the fridge or freezer is almost always a fan blade touching ice — in the ice room or at the top of the evaporator. Worth a service call: the ice is there for a reason.",
      },
    ],
  },
  {
    slug: 'error-code-repair',
    title: 'Samsung Refrigerator Error Code Repair',
    h1: 'Samsung Refrigerator Error Code Diagnosis & Repair',
    metaDescription:
      'Samsung refrigerator error code diagnosis and repair: 1E, 5E, 8E, 21E, 22E, 41C, 84C, OF OF, PC ER. Call {PHONE}.',
    shortDescription:
      'Decode the error code on your Samsung display panel and get the underlying fault repaired the same day.',
    longIntro:
      "Samsung refrigerator panels report specific faults as alphanumeric codes, and once you know the code the diagnostic path is short. The E-series codes (1E, 5E, 8E, 21E, 22E) are sensor and fan faults — the panel is reporting that one of the data inputs it expected has gone out of range, or one of the motors it expected to be turning is not. Those are usually $30-$80 part repairs and single-visit fixes.\n\nCodes ending in C are not a separate family: newer panels show some of the same faults with a C instead of an E, so 22C is the same fridge fan error as 22E. 41C and PC ER are communication failures between the display and the main board, often a loose or damaged wire harness, sometimes a failed display board or main PCB. 84C is Samsung's compressor lock code — the inverter board or the compressor itself. OF OF is not a fault at all; it's Cooling Off mode (demo mode) accidentally activated, which stops all cooling.\n\nBelow we link to a dedicated page for each code with what it means, what to safely try first, and when to stop trying and call. If you have a code on your panel right now, jump straight to that page.",
    symptoms: [
      'Numeric or alphanumeric error code on the display',
      'Display alternating between temperature and a code',
      'Beeping accompanied by a code',
      'Cooling impaired alongside an error code',
      'Code returns after a power-cycle reset',
    ],
    commonCauses: [
      'Failed sensor (thermistor) — most common cause of E-series codes',
      'Failed evaporator or fridge fan motor',
      'Communication failure between main board and display',
      'Compressor lock (inverter board or compressor)',
      'Demo mode or cooling-off mode accidentally enabled',
    ],
    causes: [
      {
        title: 'Sensor / thermistor failure (E-series codes)',
        explanation:
          "Most E codes (5E, 8E, 21E, 22E) point to a specific sensor or motor that has gone out of range. Sensor itself is cheap; getting to it sometimes requires panel removal.",
      },
      {
        title: 'Communication failure (41C, PC ER)',
        explanation:
          "The main PCB cannot talk to the display board on the door. Usually a loose or damaged wire harness, sometimes a failed board; on Family Hub models, out-of-date software.",
      },
      {
        title: 'Compressor lock (84C)',
        explanation:
          "Inverter board or compressor itself. We always test the inverter board first — it's the cheaper fix.",
      },
      {
        title: 'Demo / cooling-off mode (OF OF)',
        explanation:
          "Showroom mode that disables the compressor while keeping the panel and lights working. Not a fault — just needs to be exited via the panel.",
      },
      {
        title: 'Ice maker subsystem (8E, 14E, 39E, 40E)',
        explanation:
          "8E and 14E are ice maker sensor errors, 39E is an ice maker function error and 40E is the ice room fan. They usually come with no-ice or freeze-up symptoms.",
      },
    ],
    repairSteps: [
      'Note the exact code (some look similar — 21E vs 22E, 8E vs 5E) and pair it with the symptom.',
      'Leave the code on the display. Samsung asks owners not to unplug the fridge or press buttons to clear a code unless its steps for that code say so — for 22E, 88 88 and PC ER they do.',
      'For codes that return: the dedicated error-code page tells you what to test and replace.',
      'Replace the failed sensor / motor / board and clear the code.',
      'Run the affected subsystem (defrost, ice maker, compressor) to verify the code does not return.',
    ],
    diyVsCall:
      "Write the code down before anything else. Samsung asks owners not to unplug the fridge or work the panel to clear a code unless the steps for that code say so: for 22E, unplug and defrost with the doors open; for a voltage code such as 88 88, power off for a minute; for PC ER, reconnect the door wire harness. For OF OF, exiting Cooling Off mode via the panel is a 10-second fix you can do yourself (instructions on the OF OF page). Beyond that, the fix is component replacement and that's where we come in.",
    relatedErrorCodes: ['1E', '5E', '8E', '21E', '22E', '41C', '84C', 'OF OF', 'PC ER'],
    faq: [
      {
        q: 'My panel keeps showing different codes. Is the whole fridge dying?',
        a: 'It can mean the main PCB is failing — when the board itself glitches, it can throw codes from multiple subsystems even though the underlying sensors and motors are fine. Worth an on-site diagnosis before assuming the worst.',
      },
      {
        q: 'Can I just put tape over the code and ignore it?',
        a: "You can — and for OF OF or a transient sensor flicker, that's not unreasonable. For 84C, 41C, or codes that come with cooling problems, ignoring it is how a $200 repair becomes a $700 one. Read the code's dedicated page first.",
      },
      {
        q: 'Where do I find the model number to look up the right code list?',
        a: "On a label inside the fridge compartment, on a side wall above the top shelf, or on the label at the lower left of the cabinet exterior, near the front. Format is usually RF##XXXXX or RS##XXXXX. Have it ready when you call and we can confirm the code's meaning for your specific model.",
      },
    ],
  },
];
