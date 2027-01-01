// One short interactive story per project, shown on its /work/[slug] page. The scene for each is in src/components/stories.
// Keep to what the project really does. Anything made up for the demonstration is said to be so in `note`.

export interface Story {
  title: string
  text: string
  /** What the visitor does. Used for links to the story, so start with a verb. */
  action: string
  /** Where a figure comes from, or what is only an illustration */
  note?: string
  /** Background, text and accent, from the project's own palette */
  colours: [string, string, string]
}

export const stories: Record<string, Story> = {
  'great-british-rail': {
    title: 'One trip, too many browser tabs',
    text: 'A bus to the station, a train north, a ferry at the end. Each has its own website, and none of them knows about the others. Choose what your trip needs, then join it up.',
    action: 'Join up a journey',
    colours: ['#0b1f3f', '#ffffff', '#f2b51d'],
  },
  aeronexa: {
    title: 'A day at an airport nobody has built',
    text: 'You can’t photograph a place that doesn’t exist. So AeroNexa was drawn, modelled and rendered, from the morning charge to the last lights. Move through the day.',
    action: 'Spend a day there',
    note: 'Concept renders from AeroNexa. None of it exists.',
    colours: ['#10141b', '#f4f6f9', '#7fb0ff'],
  },
  'sky-empire': {
    title: 'You have one aircraft. Where does it go?',
    text: 'Charge too much and the seats stay empty. Charge too little and a full plane still loses money. Pick a route, set the fare and see if you’d survive your first flight.',
    action: 'Fly your first route',
    note: 'A simplified taste with made-up money. The game works out demand, costs and rivals in far more detail.',
    colours: ['#070d1a', '#f1f5f9', '#4aa8ff'],
  },
  'ramadan-2027': {
    title: 'Thirty nights, one moon',
    text: 'The month starts with a sliver of light and ends when the next one is due. What a family needs changes along the way. Turn the nights and see what’s there for each part of the month.',
    action: 'Turn the nights',
    note: 'The moon is drawn from an average lunar month. Real dates depend on sighting, and the website explains how.',
    colours: ['#161b2e', '#f8f5ee', '#d9c08a'],
  },
  'fuel-crisis-england': {
    title: 'Fill the tank. Then see who you paid.',
    text: 'The pump shows one number. Behind it are four. Put some petrol in and watch the money separate.',
    action: 'Fill the tank',
    note: 'UK average petrol price of 148.3p a litre, as shown on Fuel Crisis England on 21 December 2026. Sources there: GOV.UK and the CMA. Parts are rounded.',
    colours: ['#0b5f61', '#ffffff', '#ffd27a'],
  },
  rizqshop: {
    title: 'It starts with two names',
    text: 'A template looks like everyone’s wedding until the names on it are yours. So RizqShop lets couples see theirs before they order. Try it with any two names.',
    action: 'Open an invitation',
    note: 'A small imitation of the invitation studio. What you type stays on this page.',
    colours: ['#1f3a2c', '#faf6ee', '#dcc48a'],
  },
  'local-restaurant-tiktoks': {
    title: 'Which video won? It depends what you count',
    text: 'Three local food businesses, three short videos, March 2025. A like is a nod. A share is someone telling a friend where to eat. Change what counts and watch the winner change.',
    action: 'Pick the winner',
    note: 'Figures are taken from the screenshots shown further down this page.',
    colours: ['#111111', '#ffffff', '#ff6c89'],
  },
  'sterling-transfers': {
    title: 'The flight is at six. When does the car come?',
    text: 'Early flights are planned backwards: take-off, then check-in, then the road. That’s the worry a pre-booked car removes. Set your flight and work back to the doorstep.',
    action: 'Work back from take-off',
    note: 'A demonstration of the idea, not a booking or travel advice. Check your airline’s own check-in times.',
    colours: ['#0c1f33', '#f6f4ef', '#d4ad63'],
  },
  'renovation-resolution': {
    title: 'Take the wall out',
    text: 'People don’t buy a renovation. They buy the room they can already picture. That’s why finished work comes before the quote form on this website. Drag across the drawing.',
    action: 'Take the wall out',
    note: 'An illustration, not one of the company’s projects.',
    colours: ['#0b2216', '#fafaf7', '#e5b769'],
  },
  'sultan-and-grove': {
    title: 'A gift is packed one piece at a time',
    text: 'Dates are simple. Giving them well isn’t. The whole brand was designed around the moment a box is opened, so here’s an empty one. Fill it.',
    action: 'Pack the box',
    note: 'Sultan & Grove is a demo shop. Its products are sample listings.',
    colours: ['#17263d', '#f7f2ea', '#e0a988'],
  },
  'pakora-restaurant': {
    title: 'The bill comes first',
    text: 'Nothing spoils a good dinner like a charge you didn’t see coming. PAKORA’s booking shows what you’ll pay, and what you’d get back, before you say yes. Lay the table.',
    action: 'Lay the table',
    note: 'PAKORA is fictional, and these amounts are examples.',
    colours: ['#0b1813', '#f4efe5', '#cbb383'],
  },
  'noor-and-co': {
    title: '“I need a gift, but I don’t know what”',
    text: 'Most gift shoppers arrive with a person in mind, not a product. So the shop starts with the sentence they’d say out loud. Finish it.',
    action: 'Finish the sentence',
    note: 'Each tile stands for a product. The numbers show the idea and aren’t the shop’s real stock.',
    colours: ['#f7f3ec', '#23211e', '#1f3b2d'],
  },
  'set-your-watch': {
    title: 'Your watch has stopped',
    text: 'You find it in a drawer, still showing the minute it gave up. A manual tells you what the crown does. Turning it teaches you. Set this one to the right time.',
    action: 'Set a stopped watch',
    note: 'Checked against the clock on your device. The website itself uses the National Physical Laboratory’s time.',
    colours: ['#faf8f3', '#14213d', '#8a672f'],
  },
  'premium-business-template': {
    title: 'Same bones, different business',
    text: 'A bakery and an electrician need the same things from a page: who, what, where, call. Only the settings change. Edit the file and watch the website follow.',
    action: 'Change the business',
    note: 'The businesses here are examples.',
    colours: ['#f7f4ee', '#1b1a17', '#8a6624'],
  },
  'horizon-travel': {
    title: 'Lift the blind',
    text: 'You know the moment: the cabin is dim, you push up the blind, and there it is. This campaign gives the picture that job, and leaves one thing to press.',
    action: 'Lift the blind',
    note: 'Horizon Travel is a fictional company. This is concept artwork.',
    colours: ['#08122a', '#ffffff', '#93c5fd'],
  },
  'custom-wala': {
    title: 'Same car, after dark',
    text: 'Car lighting is hard to describe and easy to show. That is why the website leads with real installs. Choose a colour and put some stars in the roof.',
    action: 'Light up the cabin',
    note: 'A drawing to show the idea, not one of Custom Wala’s installs. Those are on the website.',
    colours: ['#070608', '#f4f1ec', '#f2cf4a'],
  },
  'modest-luxe': {
    title: 'Keep taking things away',
    text: 'Online shops shout. This design brief asked for the opposite: a small label that feels premium without hiding the clothes. Clear the noise and see what was there all along.',
    action: 'Clear the noise',
    note: 'Modest Luxe is a fictional label. This is concept artwork.',
    colours: ['#f0ebe4', '#1a1410', '#6f5d4c'],
  },
  'hot-food-house': {
    title: 'Friday night, everyone’s hungry',
    text: 'Nobody reads a takeaway website. They point at things. So the menu comes first and the basket keeps up. Build something.',
    action: 'Build a burger',
    note: 'Hot Food House is a demo. The real menu is on the demo website.',
    colours: ['#0d0d0d', '#f7f3ea', '#e87524'],
  },
  'addiesdive-catalogue': {
    title: 'How deep is 1,000 metres?',
    text: 'A spec table says “1000 m” and your eyes slide past it. This catalogue is about making numbers like that mean something. Take the watch down.',
    action: 'Dive with the watch',
    note: '1000 m is the water resistance listed for the AD2526. It’s a rating, not dive advice. This is an unofficial catalogue.',
    colours: ['#101214', '#f4f5f3', '#f07832'],
  },
  'eid-2026': {
    title: 'There are six stars to find',
    text: 'Children would rather look for things than read about history. So this website breaks up its facts with a quiz and games. Here are six to find, three for each Eid.',
    action: 'Find the six stars',
    note: 'Facts and dates from the Eid 2026 website.',
    colours: ['#0a1a0f', '#ffffff', '#f0d060'],
  },
}
