export interface ErrorFaqItem {
  q: string;
  a: string;
}

export interface ErrorCode {
  code: string;
  slug: string;
  title: string;
  meaning: string;
  rootCauses: string[];
  whatToTry: string[];
  whenToCallPro: string;
  howWeFix: string;
  relatedServiceSlug?: string;
  faq: ErrorFaqItem[];
}

export const ERROR_CODES: ErrorCode[] = [
  {
    code: '1E',
    slug: '1e',
    title: 'Samsung 1E Error — Freezer Sensor',
    meaning:
      "1E is the freezer temperature sensor error. Samsung's service documents list fault number 1 as the freezer room sensor: the main board sees the sensor circuit open, shorted, or reading outside its valid range (above 149°F or below -58°F). The board uses this sensor to decide when the freezer needs cooling, so with a bad reading it can no longer hold the freezer at the set temperature.",
    rootCauses: [
      'Failed freezer temperature sensor (thermistor)',
      'Sensor connector pulled loose or making poor contact',
      'Open or shorted sensor wiring',
      'Failed main control board (rare, but possible)',
    ],
    whatToTry: [
      'Write down the code and whether it blinks. Samsung advises against unplugging the refrigerator or pressing panel buttons to make a code go away — it makes the fault harder to diagnose.',
      'Put a thermometer on a freezer shelf: the freezer should hold about 0°F (-18°C).',
      'Keep the doors closed, and move frozen food to a cooler if the freezer is warming up.',
    ],
    whenToCallPro:
      'A 1E that stays on the display means the freezer sensor circuit needs testing: the sensor itself, its connector, and the wiring back to the main board. Until it is fixed the board is not measuring the freezer temperature correctly.',
    howWeFix:
      "We measure the sensor circuit at the main board (Samsung's service data treats a sensor above 100 kΩ as open and below 2 kΩ as shorted), then replace the sensor or repair the connector or wiring, whichever tested bad. We rerun the self-diagnosis to confirm the code is gone and check that the freezer is pulling back down to temperature.",
    relatedServiceSlug: 'freezer-not-freezing',
    faq: [
      {
        q: 'Will the 1E error affect my fridge cooling?',
        a: 'It is a freezer sensor code, so the freezer is the compartment at risk: with a bad reading the board cannot regulate the freezer temperature. Check frozen food and move it to a cooler if it is softening.',
      },
      {
        q: 'Can I just clear the code and ignore it?',
        a: 'Clearing it does not fix the sensor circuit, and Samsung advises against trying to make a code go away from the panel. If the fault is still there, the refrigerator shows the code again the next time it checks itself.',
      },
      {
        q: 'How much does fixing 1E cost?',
        a: 'A sensor or connector repair is at the inexpensive end; a main control board costs more. You get one price after the technician has tested the circuit, before any work starts.',
      },
    ],
  },
  {
    code: '5E',
    slug: '5e',
    title: 'Samsung 5E Error — Fridge Defrost Sensor',
    meaning:
      "5E reports a fridge-section defrost sensor (thermistor) reading out of range. This sensor tells the main control board when the fridge-side coil reaches the temperature that should trigger end-of-defrost. Without it, the board can't run a normal defrost cycle, and over time the coil ices up and cooling drops.",
    rootCauses: [
      'Failed defrost thermistor on the fridge-section coil',
      'Damaged sensor harness',
      'Loose connection at the main board',
      'Sensor encased in ice after an incomplete defrost',
    ],
    whatToTry: [
      'Write down the code and whether it blinks. Samsung advises against unplugging the refrigerator or pressing panel buttons to make a code go away — it makes the fault harder to diagnose.',
      'Empty the fridge and check the rear inner wall for excessive frost.',
      'Keep food a couple of inches clear of the vents on the rear wall of the fridge.',
    ],
    whenToCallPro:
      'A persistent 5E almost always means the sensor or its wiring needs replacement. The board can report the fault but cannot fix it. Untreated, the coil eventually ices over and the fridge stops cooling.',
    howWeFix:
      'We test the thermistor for resistance vs temperature curve, verify the harness, and replace the failed component. The defrost cycle is verified before we leave to confirm the board runs end-of-defrost normally.',
    relatedServiceSlug: 'not-cooling',
    faq: [
      {
        q: 'Will my fridge stop cooling if I ignore 5E?',
        a: 'Eventually yes — without a working defrost sensor the cycle is incomplete, frost builds up on the coil over weeks, and airflow drops. Address it before it cascades into a not-cooling call.',
      },
      {
        q: 'Is 5E the same as 4E?',
        a: 'No. They are the same kind of fault on two different coils: Samsung lists 4E as the freezer defrost sensor and 5E as the fridge defrost sensor. The test and the repair are alike, but the sensor sits on a different evaporator.',
      },
    ],
  },
  {
    code: '8E',
    slug: '8e',
    title: 'Samsung 8E Error — Ice Maker Sensor',
    meaning:
      "8E reports a fault on the ice maker temperature sensor (thermistor). Samsung's code list names it the freezer ice maker sensor; some models report the sensor of the fridge-section ice maker as 14E instead. The board uses this sensor to time the harvest cycle — once the mold is cold enough, the board runs the eject motor. If the sensor reads out of range, no harvest happens.",
    rootCauses: [
      'Failed ice maker thermistor',
      'Sensor connector loose or making poor contact',
      'Open or shorted sensor wiring',
      'Failed ice maker assembly',
    ],
    whatToTry: [
      'Write down the code and whether it blinks. Samsung advises against unplugging the refrigerator or pressing panel buttons to make a code go away — it makes the fault harder to diagnose.',
      'Remove the ice bucket and look for frost or ice built up around the ice maker.',
      'Confirm the freezer is holding 0°F (-18°C).',
    ],
    whenToCallPro:
      'If 8E stays on the display, the ice maker sensor circuit needs testing. The sensor is part of the ice maker, so a failed sensor usually means replacing the ice maker assembly. If the ice compartment is also frozen up, that has to be cleared and its cause fixed on the same visit.',
    howWeFix:
      "On the visit we test the sensor circuit, thaw any ice with a steamer, and replace the ice maker assembly when its sensor has failed. On French Door models with a frozen ice room we also follow Samsung's service procedure for it: remove all the ice, seal the gaps in the ice room and check the fill tube. Then we run the ice maker test cycle and confirm the code is gone.",
    relatedServiceSlug: 'ice-maker-repair',
    faq: [
      {
        q: 'My ice maker is also frozen solid. Are these the same problem?',
        a: "They often show up together, but they are two faults. 8E is the sensor circuit. A frozen ice compartment is ice build-up, which Samsung's service bulletins trace to air leaking into the ice room, a fill tube that sprays water, a failed ice room fan or a blocked drain. Both need to be dealt with on the same visit.",
      },
      {
        q: 'Can I disable the ice maker and just live with it?',
        a: "Yes — turn the ice maker off via the front panel. The 8E may continue to display until cleared, but cooling is unaffected.",
      },
    ],
  },
  {
    code: '21E',
    slug: '21e',
    title: 'Samsung 21E Error — Freezer Evaporator Fan',
    meaning:
      "21E means the freezer evaporator fan motor is not turning at the speed the main board expects, or is reporting no rotation at all. With no airflow over the cold coil, the freezer can't get cold even though the compressor is running.",
    rootCauses: [
      'Ice around the fan blade — the usual cause according to Samsung, from a door left open or a gap in the door gasket',
      'Failed evaporator fan motor',
      'Damaged fan harness',
      'Failed main control board fan driver',
    ],
    whatToTry: [
      'With the freezer closed, listen for the fan behind the rear panel. It stops while the door is open, so you will not hear it with the door open.',
      'Make sure the freezer is not packed so full that it cannot close completely, and check that the door gasket touches all the way around.',
      'Samsung says you can defrost the unit yourself: empty it and leave it switched off with the doors open until the ice has melted, then restart. If the code comes back, it needs service.',
    ],
    whenToCallPro:
      'If you hear no fan sound or the code returns, the evaporator fan motor needs replacement. We also inspect the defrost system because a defrost fault often causes the ice that jams the fan in the first place.',
    howWeFix:
      "We pull the rear freezer panel, thaw any ice, test and replace the fan motor, and verify the defrost system is running normally so the failure does not return. Single-visit repair on most models.",
    relatedServiceSlug: 'freezer-not-freezing',
    faq: [
      {
        q: 'Why does my fan keep failing?',
        a: 'Usually because ice keeps reaching it. Ice builds up behind the panel — from a weak defrost system, a door left open or a gap in the gasket — and stops the blade. Replacing only the fan without removing the source of the ice is a temporary fix.',
      },
      {
        q: 'How fast does the freezer warm up after 21E appears?',
        a: 'It starts warming within hours. Move ice cream and frozen food to a cooler if the repair is more than a few hours away.',
      },
    ],
  },
  {
    code: '22E',
    slug: '22e',
    title: 'Samsung 22E Error — Fridge Evaporator Fan',
    meaning:
      '22E (22C on some displays) reports a fridge-side fan failure on Samsung Twin Cooling models. These units have a dedicated fridge-section fan that pushes air across the fridge coil. When it fails or stalls, the fridge warms up while the freezer stays cold.',
    rootCauses: [
      'Ice on the fridge evaporator reaching the fan blade — Samsung traces it to a clogged defrost drain, an air leak or an incomplete defrost',
      'Fridge door left open too long',
      'Failed fridge fan motor',
      'Damaged fan harness',
    ],
    whatToTry: [
      "Samsung's own first step for 22E: move the food to a cooler, unplug the refrigerator and leave the doors open for a few hours so the ice around the fan melts. Then plug it back in and close the doors.",
      'Check that the fridge doors close fully and the gaskets seal — a door left open is one of the causes Samsung lists.',
      'If the code returns, it needs service.',
    ],
    whenToCallPro:
      'A 22E that returns after a full defrost means the fan motor, its circuit or the source of the ice needs service. We check the fridge evaporator, its defrost heater and sensor, and the defrost drain — on Samsung dual-evaporator models an iced-over fridge coil is the usual reason the fan stops.',
    howWeFix:
      'We remove the rear panel of the fridge compartment, melt any ice on the evaporator, clear the defrost drain, test the fan motor and replace it if it has failed, and verify normal airflow at the upper fridge vent before closing.',
    relatedServiceSlug: 'not-cooling',
    faq: [
      {
        q: 'My fridge has Twin Cooling Plus — does that change the repair?',
        a: 'Yes — Twin Cooling models have separate fans for fridge and freezer, and 22E points specifically to the fridge fan. The repair is similar but the fan sits on the fridge side, not the freezer.',
      },
      {
        q: 'Can I keep using the fridge with 22E showing?',
        a: 'For a few hours, yes. The fridge warms up over the day. If repair is more than 24 hours away, move perishables to a cooler.',
      },
    ],
  },
  {
    code: '41C',
    slug: '41c',
    title: 'Samsung 41C Error — Main Board to Display Communication',
    meaning:
      '41C is a communication error between the main control board and the display. Samsung lists it for 3-Door French Door Family Hub models, where it often appears after a software update; its service bulletin traces repeat cases to signal interference or a poor connection between the screen and the main board. Cooling normally continues, but the panel may not respond reliably.',
    rootCauses: [
      'Family Hub software that is out of date',
      'Loose or damaged connector or wiring between the display and the main board, including the wiring through the door hinge',
      'Signal interference from wiring that overlaps components inside the control box',
      'Failed display board or main PCB',
    ],
    whatToTry: [
      "On a Family Hub, confirm the latest software update has been downloaded and installed — Samsung's first step for this code.",
      'If 41C shows once right after an update, tap OK. Samsung treats a single occurrence after an update as normal.',
      'If it appears again, it needs service.',
    ],
    whenToCallPro:
      'A 41C that keeps returning usually traces to a connector or wiring fault between the display and the main board, a failed display board, or a failed main PCB. It needs hands-on diagnosis to isolate which one. Cheap problem (wiring) or expensive problem (board) — only diagnosis tells the difference.',
    howWeFix:
      'We check the connectors at the main board and at the display, the wiring through the door hinge and how the harness is routed inside the control box, and confirm the software is current. Then we replace the wiring, the display or the main PCB, depending on what tests fail.',
    relatedServiceSlug: 'control-board-repair',
    faq: [
      {
        q: 'Is it safe to use the fridge while 41C is showing?',
        a: "Cooling is unaffected, but you can't trust the panel — Power Cool, ice maker on/off, temperature changes may not actually take effect. Address it within a couple of weeks rather than living with it.",
      },
      {
        q: 'Could a power surge cause 41C?',
        a: 'It can. Samsung lists a recent power surge among the causes of its panel communication errors. If 41C appeared right after a storm or grid event, surge damage is possible; on a Family Hub, check for a pending software update first.',
      },
    ],
  },
  {
    code: '84C',
    slug: '84c',
    title: 'Samsung 84C Error — Compressor Lock',
    meaning:
      "84C is Samsung's compressor lock error: the inverter board detects that the digital inverter compressor motor is locked or is not turning at the speed it commands. (A plain start failure has its own fault number, 81.) The fridge will not cool properly until this is resolved. It is the most serious of the common Samsung error codes because the underlying cause is in the cooling system itself.",
    rootCauses: [
      'Failed inverter board',
      'Compressor mechanically locked, or its windings failed',
      "A fault in the sealed system — Samsung's checklist for this code is the compressor and the refrigeration cycle",
      'Low or unstable supply voltage',
    ],
    whatToTry: [
      "Write down the code. Samsung's guidance for 84C is to request service, and it advises against unplugging the fridge or pressing panel buttons to clear a code.",
      'Confirm the unit is on a properly grounded dedicated circuit, not sharing with a microwave or AC.',
    ],
    whenToCallPro:
      'An 84C that does not clear means testing the inverter board, the compressor and the supply voltage, then replacing whichever has failed. This is not a DIY repair — opening a sealed system charged with R-134a legally requires EPA Section 608 certification, the R-600a used in other Samsung units is flammable, and the inverter board carries lethal voltages until fully discharged. Call.',
    howWeFix:
      "We test the inverter board first because it is the cheaper part to replace, and we check the supply voltage, which Samsung's checklist for this code also includes. If the board tests good, we test compressor windings. Replacement of either resolves 84C; on a confirmed bad compressor we present the cost vs. replacement decision honestly before any work starts.",
    relatedServiceSlug: 'compressor-repair',
    faq: [
      {
        q: 'My fridge shows 84C and is completely warm. How long do I have?',
        a: "The fridge holds about four hours, freezer 24-48 hours. Move perishables to a cooler. Same-day service is usually available.",
      },
      {
        q: 'Is the compressor under warranty?',
        a: "Samsung's U.S. limited warranty covers the digital inverter compressor for 10 years on the part and 5 years on labor, and the sealed system for 5 years parts and labor. Warranty repairs go through Samsung's own service network, not through us — so if your unit is inside those terms, call Samsung first. Have the model and serial number ready and we will tell you whether it is worth that call.",
      },
      {
        q: 'Should I just replace the fridge?',
        a: "Depends on age and condition. On a 5-year-old unit a compressor or inverter board repair is usually worth it. On a 12-year-old unit, replacement often makes more sense. We give you both numbers and let you decide.",
      },
    ],
  },
  {
    code: 'OF OF',
    slug: 'of-of',
    title: 'Samsung OF OF — Demo / Cooling-Off Mode',
    meaning:
      'OF OF (also shown as O FF, OFF OFF or scrolling temperature bars) is not an error — it means the refrigerator is in Cooling Off mode, also called Demo or Shop mode. Lights, panel, and fans work, but the compressor never runs. The fridge looks alive but never gets cold. Often activated accidentally by a button-combination press.',
    rootCauses: [
      'Cooling Off (Demo) mode accidentally enabled by a panel button combination',
      'Cooling Off switched on in the Family Hub Fridge Manager app',
      'Unit never taken out of showroom mode after delivery — unplugging it does not cancel the mode',
    ],
    whatToTry: [
      'On most models with the control panel on the door: touch and hold the top two buttons on the left side of the panel for 5-8 seconds, until the refrigerator chimes. If nothing changes, hold those two plus the top button on the right side — newer panels need all three.',
      'On Family Hub models: Apps → Fridge Manager → Fridge Settings → Cooling Off → Deactivate → Proceed.',
      'The code disappears after a few seconds and cooling restarts. If the display goes back to OF OF, repeat the steps.',
    ],
    whenToCallPro:
      'If the refrigerator still does not cool after it has left Cooling Off mode, you have a real cooling fault and need service.',
    howWeFix:
      "If exiting Demo mode does resolve it, no service is needed and we will tell you that on the phone. If it doesn't, we treat it as a no-cool diagnostic call and find the underlying fault on-site.",
    relatedServiceSlug: 'not-cooling',
    faq: [
      {
        q: "I hold the buttons but it won't exit Demo mode. What now?",
        a: 'The buttons depend on where the panel is. Panel on the door frame: hold Power Freeze and Freezer for about 8 seconds; if that does nothing, hold Power Freeze, Freezer and Fridge; if your panel does not have those, hold Ice Off and Freezer. Bespoke models: hold < and > for 6 seconds, then press O. If none of these work, your user manual lists the combination for your model, and we can confirm it over the phone.',
      },
      {
        q: 'Why would Demo mode activate by itself?',
        a: "It doesn't. It is switched on by a button combination — usually by accident, often by kids — or the unit was never taken out of showroom mode. Unplugging the refrigerator does not cancel it.",
      },
    ],
  },
  {
    code: 'PC ER',
    slug: 'pc-er',
    title: 'Samsung PC ER — Panel to Control Communication',
    meaning:
      'PC ER (or PC CH) reports a communication failure between the front display panel and the main control board. Symptom-wise it overlaps with 41C — panel becomes unreliable, settings may not stick, codes flicker. Samsung says it can appear after a power surge or when the door wiring is not properly connected.',
    rootCauses: [
      'Door wire harness connector loose or not fully seated',
      'Recent power surge',
      'Failed display board',
      'Failed main PCB',
    ],
    whatToTry: [
      "Samsung's own steps for this code: unplug the refrigerator or switch it off at the circuit breaker, disconnect and reconnect the wire harness above the door, then restore power.",
      'If the code returns, it needs service.',
    ],
    whenToCallPro:
      'PC ER that comes back after the harness has been reconnected means the display board, the main board, or the wiring between them needs repair. Diagnosis on-site narrows down which.',
    howWeFix:
      'Same diagnostic path as 41C: check the harness connectors above the door and at the main board, inspect the wiring through the hinge, test the data lines at both boards, and replace the failed component. Most PC ER repairs are single-visit jobs.',
    relatedServiceSlug: 'control-board-repair',
    faq: [
      {
        q: 'How is PC ER different from 41C?',
        a: "Both point at the link between the display and the main board. In Samsung's service documents the panel-to-main communication error is fault number 41, and the panel shows it as PC ER; 41C is how Family Hub models report a display communication fault. The diagnostic path is the same.",
      },
      {
        q: 'It started right after we lost power. Connection?',
        a: 'Quite possibly — Samsung lists a recent power surge as a cause of this code. Try its fix first: power off, reconnect the wire harness above the door, power on. If the code stays, a board may have been damaged.',
      },
    ],
  },
];
