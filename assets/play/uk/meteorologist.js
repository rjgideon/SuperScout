/* Activities for the UK Meteorologist guide. Instruments, oktas and pressure from Met Office measuring pages;
   Beaufort speeds from the Met Office scale; clouds, air masses, forecasts, charts and fronts from Met Office pages. */
(function () {
  "use strict";
  SS.add('uk-me-tools', SS.match({
    title: 'Weather station', intro: 'Match each measurement to how it\u2019s taken.', left: 'Measurement', right: 'How', take: 6,
    pairs: [
      ['Wind force', 'Anemometer, or the Beaufort scale by eye', 'Official anemometers sit 10 m above the ground.'],
      ['Wind direction', 'Weather vane', 'Named by where the wind comes from.'],
      ['Cloud amount', 'Counting oktas: eighths of the sky', '0 is clear, 8 is full cover.'],
      ['Temperature', 'Thermometer in a Stevenson screen', 'A white, slatted box that lets air through.'],
      ['Pressure', 'Barometer, in hectopascals', 'High usually means settled; low usually means wet and windy.'],
      ['Rainfall', 'Rain gauge, in millimetres', 'Tipping-bucket gauges also measure how hard it\u2019s raining.'],
      ['Humidity', 'Wet and dry bulb thermometers', 'Evaporation cools the wet bulb. The gap gives the humidity.']
    ]
  }));

  SS.add('uk-me-beaufort', SS.sequence({
    title: 'Climb the Beaufort scale', intro: 'Put these winds in order, from calmest to strongest.',
    steps: [
      { t: 'Calm: under 1 mph', why: 'Force 0.' },
      { t: 'Light breeze: 4 to 7 mph', why: 'Force 2.' },
      { t: 'Moderate breeze: 13 to 18 mph', why: 'Force 4.' },
      { t: 'Strong breeze: 25 to 31 mph', why: 'Force 6.' },
      { t: 'Gale: 39 to 46 mph', why: 'Force 8.' },
      { t: 'Storm: 55 to 63 mph', why: 'Force 10.' },
      { t: 'Hurricane: 73 mph or more', why: 'Force 12, the top of the scale.' }
    ]
  }));

  SS.add('uk-me-clouds', SS.sort({
    title: 'Low, medium or high?', intro: 'Sort the ten main cloud types by the height of their base.', take: 8,
    bins: [{ id: 'low', label: 'Low', hint: 'Below about 6,500 ft' }, { id: 'mid', label: 'Medium', hint: '6,500 to 20,000 ft' }, { id: 'high', label: 'High', hint: '20,000 ft and above' }],
    cards: [
      { t: 'Cumulus', bin: 'low', why: 'Heaped up and puffy, with a low base.' },
      { t: 'Stratus', bin: 'low', why: 'Flat and layered, and low. It often forms when air rises over hills.' },
      { t: 'Stratocumulus', bin: 'low', why: 'A low cloud: layered (strato) and heaped (cumulus).' },
      { t: 'Cumulonimbus', bin: 'low', why: 'A heaped, rain-bearing cloud. The Met Office lists it with the low clouds because its base is low.' },
      { t: 'Altocumulus', bin: 'mid', why: '\u201cAlto\u201d means medium level.' },
      { t: 'Altostratus', bin: 'mid', why: 'A medium-level layer cloud.' },
      { t: 'Nimbostratus', bin: 'mid', why: 'The Met Office lists it as medium level. \u201cNimbo\u201d means rain-bearing.' },
      { t: 'Cirrus', bin: 'high', why: 'High and wispy, made of ice crystals because it\u2019s so cold up there.' },
      { t: 'Cirrocumulus', bin: 'high', why: '\u201cCirro\u201d means high up.' },
      { t: 'Cirrostratus', bin: 'high', why: 'A high, layered cloud.' }
    ]
  }));

  SS.add('uk-me-forecast', SS.sequence({
    title: 'Making a forecast', intro: 'Put the Met Office\u2019s forecasting steps in order.',
    steps: [
      { t: 'Collect millions of observations from satellites, stations, radar and more', why: 'You need to know what the weather is doing now.' },
      { t: 'Blend them with the last forecast to fill the gaps', why: 'That\u2019s data assimilation. Nobody measures the middle of every ocean.' },
      { t: 'A supercomputer solves the equations of the atmosphere', why: 'The model predicts how the air will change.' },
      { t: 'Meteorologists check the results and add local knowledge', why: 'People watch the models around the clock.' },
      { t: 'The forecast goes out to the public', why: 'On websites, apps, TV and radio.' }
    ]
  }));

  SS.add('uk-me-chart', SS.quiz({
    title: 'Read the chart', intro: 'You\u2019re looking at a Met Office surface pressure chart. Choose the best answer.', take: 7,
    qs: [
      { q: 'What do isobars join?', a: ['Places with the same air pressure', 'Places with the same temperature', 'Places with the same rainfall'], why: 'Isobars are lines of equal pressure.' },
      { q: 'The isobars are crowded close together over Scotland. What does that mean?', a: ['Strong winds', 'Calm weather', 'Fog'], why: 'Closely spaced isobars mean strong winds.' },
      { q: 'Which way does the wind go round a low?', a: ['Anticlockwise', 'Clockwise', 'Straight into the middle'], why: 'Anticlockwise round lows, clockwise round highs.' },
      { q: 'A blue line with triangles is heading your way. What is it?', a: ['A cold front', 'A warm front', 'An isobar'], why: 'Blue with triangles is a cold front. The triangles point where it\u2019s going.' },
      { q: 'What weather often follows a cold front?', a: ['Clearer, cooler conditions after a band of rain', 'A week of fog', 'Hotter, more humid air'], why: 'Rain, then brighter and cooler.' },
      { q: 'A red line with semicircles is arriving. What should you expect?', a: ['A long spell of rain or drizzle, then warmer, more humid air', 'Sudden snow', 'Clear blue skies straight away'], why: 'That\u2019s a warm front.' },
      { q: 'A big H sits over the UK with isobars far apart. What\u2019s likely?', a: ['Clear skies and light winds', 'Storms', 'Hurricane-force winds'], why: 'High pressure usually brings settled weather.' },
      { q: 'A purple line with both triangles and semicircles?', a: ['An occluded front: a cold front has caught up with a warm front', 'A mistake on the chart', 'A sea breeze'], why: 'It combines features of both.' }
    ]
  }));
})();
