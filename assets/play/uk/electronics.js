/* Activities for the UK Electronics guide. Colour code, capacitor codes, LED, diode, IC and meter facts from Electronics Club
   (electronicsclub.info); soldering fume hazard from HSE; analogue and digital from SparkFun. */
(function () {
  "use strict";
  SS.add('uk-el-parts', SS.match({
    title: 'Name that part', intro: 'Match each component to what it does in a circuit.', left: 'Component', right: 'What it does', take: 7,
    pairs: [
      ['Resistor', 'Limits the current', 'A passive part: it supplies no electricity of its own.'],
      ['Capacitor', 'Stores electric charge', 'Used for timing, smoothing and filtering.'],
      ['Diode', 'Lets current flow one way only', 'The line on its body marks the cathode.'],
      ['LED', 'A diode that gives out light', 'It needs a resistor in series or it burns out.'],
      ['Transistor', 'A switch or an amplifier', 'Its legs are base, collector and emitter.'],
      ['555 timer IC', 'Makes pulses and square waves', 'A whole circuit in one 8-pin chip.'],
      ['LDR', 'Resistance changes with light', 'Useful for circuits that react to dark and light.']
    ]
  }));

  SS.add('uk-el-code', SS.quiz({
    title: 'Read the markings', intro: 'Black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9.', take: 7,
    qs: [
      { q: 'Brown, black, red, gold', a: ['1 kΩ, ±5%', '102 Ω, ±5%', '10 Ω, ±10%'], why: '1, 0, then two zeros = 1,000 Ω. Gold is ±5%.' },
      { q: 'Yellow, violet, red, gold', a: ['4.7 kΩ, ±5%', '472 Ω, ±5%', '47 kΩ, ±10%'], why: '4, 7, two zeros = 4,700 Ω.' },
      { q: 'Red, violet, yellow, gold', a: ['270 kΩ', '27 kΩ', '2.7 kΩ'], why: '2, 7, four zeros = 270,000 Ω.' },
      { q: 'Brown, black, orange, silver', a: ['10 kΩ, ±10%', '1 kΩ, ±5%', '103 Ω, ±10%'], why: '1, 0, three zeros = 10,000 Ω. Silver is ±10%.' },
      { q: 'A circuit diagram says 2K7. What is it?', a: ['2.7 kΩ', '27 Ω', '2,007 Ω'], why: 'The K sits where the decimal point goes, and means thousands.' },
      { q: 'A small ceramic capacitor is marked 104.', a: ['100 nF', '104 pF', '104 µF'], why: '10 then four zeros = 100,000 pF = 100 nF.' },
      { q: 'Your circuit runs on 9 V. Which electrolytic capacitor?', a: ['One rated 25 V', 'One rated 6.3 V', 'Rating doesn\u2019t matter'], why: 'Pick a voltage rating above your supply. 25 V is a sensible minimum for battery circuits.' },
      { q: 'A resistor has only three bands. Its tolerance?', a: ['±20%', '±5%', '±1%'], why: 'No fourth band means ±20%.' }
    ]
  }));

  SS.add('uk-el-pins', SS.quiz({
    title: 'Which way round?', intro: 'Fit it the wrong way and it won\u2019t work, or it might be damaged. Pick the right answer.', take: 5,
    qs: [
      { q: 'Which end of a diode is the cathode?', a: ['The end with the painted line', 'The end without a line', 'Either end'], why: 'The line marks the cathode. Current flows towards it.' },
      { q: 'An LED has one long leg and one short. Which is the cathode?', a: ['The short leg', 'The long leg', 'Neither'], why: 'Short leg, and often a flat on the body, marks the cathode.' },
      { q: 'On the common upright electrolytic capacitor, which leg is positive?', a: ['The longer one', 'The shorter one', 'It doesn\u2019t matter'], why: 'Electrolytics must go the right way round.' },
      { q: 'An 8-pin IC has a notch at one end. Where\u2019s pin 1?', a: ['Next to the notch, and the rest go anticlockwise', 'Opposite the notch', 'In the middle of one side'], why: 'Pins are numbered anticlockwise round the chip, starting near the notch or dot.' },
      { q: 'In a circuit symbol, which way does the diode\u2019s arrow point?', a: ['The way current can flow', 'The way current is blocked', 'Towards the battery'], why: 'The triangle points at the bar, which is the cathode.' }
    ]
  }));

  SS.add('uk-el-safe', SS.sort({
    title: 'Safe at the bench?', intro: 'Is each habit safe, or a risk?', take: 8,
    bins: [{ id: 'ok', label: 'Safe habit' }, { id: 'no', label: 'Risky' }],
    cards: [
      { t: 'Putting the iron back in its stand between every joint', bin: 'ok', why: 'The tip is around 400\u00b0C. The stand is its only safe place.' },
      { t: 'Resting the iron on the bench for a second while you grab a part', bin: 'no', why: 'That\u2019s how burns and melted cables happen.' },
      { t: 'Leaning right over the joint to see better', bin: 'no', why: 'Rosin flux smoke is a big cause of work-related asthma in Britain. Keep your head out of it.' },
      { t: 'A fume extractor or an open window', bin: 'ok', why: 'Fume extraction is the first control HSE lists.' },
      { t: 'Lead-free solder, and washing your hands afterwards', bin: 'ok', why: 'Lead is toxic. Wash your hands whatever solder you use.' },
      { t: 'Turning the iron up to full so it\u2019s quicker', bin: 'no', why: 'Never overheat the iron. More heat means more fume.' },
      { t: 'Taking a chip out of its antistatic bag only when you need it', bin: 'ok', why: 'Many ICs can be damaged by static.' },
      { t: 'Connecting an LED straight to a battery to test it', bin: 'no', why: 'Without a series resistor it burns out almost at once.' },
      { t: 'Opening an old mains-powered gadget to reuse its parts', bin: 'no', why: 'Stay low voltage. Never work on anything that plugs into the mains.' }
    ]
  }));

  SS.add('uk-el-ohm', SS.quiz({
    title: 'Ohm\u2019s law workout', intro: 'V = I \u00d7 R. So I = V \u00f7 R, and R = V \u00f7 I. Remember 1 mA = 0.001 A.', take: 6,
    qs: [
      { q: 'A 9 V battery and a 1 kΩ resistor. What current?', a: ['9 mA', '9 A', '0.9 mA'], why: '9 \u00f7 1000 = 0.009 A = 9 mA.' },
      { q: 'You double the resistance. What happens to the current?', a: ['It halves', 'It doubles', 'It stays the same'], why: 'Same voltage, twice the resistance, half the current.' },
      { q: 'You measure 6 V across a resistor and 3 mA through it. Its resistance?', a: ['2 kΩ', '18 Ω', '0.5 Ω'], why: '6 \u00f7 0.003 = 2,000 Ω.' },
      { q: 'How do you connect a meter to measure current?', a: ['In series: break the circuit and put the meter in the gap', 'Across the battery', 'Across the resistor'], why: 'The current has to flow through the meter.' },
      { q: 'How do you connect a meter to measure voltage?', a: ['Across the part, in parallel', 'In series, in a gap', 'To one leg only'], why: 'A voltmeter compares two points.' },
      { q: 'Your digital meter shows just a 1 on the left.', a: ['It\u2019s over range: turn the range up', 'The battery is 1 V', 'It\u2019s broken'], why: 'That\u2019s how most digital meters say \u201ctoo big for this range\u201d.' }
    ]
  }));

  SS.add('uk-el-joint', SS.sequence({
    title: 'Make a good solder joint', intro: 'Stripboard, a resistor and a hot iron. Put the steps in order.',
    steps: [
      { t: 'Set up: iron in its stand, fume extraction on, damp sponge ready', why: 'Safety first, every time.' },
      { t: 'Push the resistor through the board and bend the legs slightly so it stays put', why: 'So it doesn\u2019t fall out when you turn the board over.' },
      { t: 'Touch the iron to both the leg and the copper track for a few seconds', why: 'Heat the joint, not the solder.' },
      { t: 'Feed a little solder onto the joint, not onto the iron', why: 'Hot metal pulls the solder in.' },
      { t: 'Take the solder away, then the iron, and hold still while it sets', why: 'Moving it now makes a dull, weak joint.' },
      { t: 'Check for a shiny volcano shape. If not, reheat and add a little more', why: 'A good joint is smooth and shiny.' },
      { t: 'Iron back in its stand, then wash your hands', why: 'Every time.' }
    ]
  }));

  SS.add('uk-el-life', SS.sort({
    title: 'Analogue or digital?', intro: 'Is each thing mainly analogue (smooth, any value) or digital (set steps, on or off)?', take: 8,
    bins: [{ id: 'an', label: 'Analogue' }, { id: 'dig', label: 'Digital' }],
    cards: [
      { t: 'The signal coming out of a microphone', bin: 'an', why: 'It rises and falls smoothly with the sound.' },
      { t: 'An HDMI cable to a TV', bin: 'dig', why: 'HDMI sends digital signals.' },
      { t: 'A microcontroller running a program', bin: 'dig', why: 'Processors work in the digital world.' },
      { t: 'Two resistors used as a voltage divider', bin: 'an', why: 'The output can be any voltage in between.' },
      { t: 'A transistor used as an amplifier, partly on', bin: 'an', why: 'As an amplifier, it\u2019s always partly on.' },
      { t: 'A transistor switching an LED fully on or fully off', bin: 'dig', why: 'As a switch it\u2019s either on or off.' },
      { t: 'A 555 timer making a square wave', bin: 'dig', why: 'A square wave jumps between two levels.' },
      { t: 'A logic gate', bin: 'dig', why: 'Logic gates are building blocks of digital circuits.' }
    ]
  }));
})();
