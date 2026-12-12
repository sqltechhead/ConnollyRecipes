// Ingredient vocabulary shared by the build (pantry index) and the browser
// (shopping-list aisles). Pure TypeScript, no Astro imports, so both can use it.

export type Aisle = 'Meat & fish' | 'Fruit & veg' | 'Dairy & eggs' | 'Baking' | 'Herbs & spices' | 'Cupboard' | 'Bakery' | 'Drinks' | 'Other';

export const AISLE_ORDER: Aisle[] = ['Fruit & veg', 'Meat & fish', 'Dairy & eggs', 'Bakery', 'Baking', 'Herbs & spices', 'Cupboard', 'Drinks', 'Other'];

export const AISLE_EMOJI: Record<Aisle, string> = {
  'Fruit & veg': '🥕', 'Meat & fish': '🥩', 'Dairy & eggs': '🧀', Bakery: '🥖', Baking: '🧁',
  'Herbs & spices': '🌿', Cupboard: '🥫', Drinks: '🥤', Other: '🛒',
};

interface Entry { key: string; label: string; aisle: Aisle; match: RegExp; staple?: boolean }

// Order matters: more specific phrases come first ("brown sugar" before "sugar").
const E = (key: string, label: string, aisle: Aisle, match: RegExp, staple = false): Entry => ({ key, label, aisle, match, staple });

export const VOCAB: Entry[] = [
  // Things that are recipes on this site (rubs and sauces) — matched first so
  // "Brisket Rub" isn't filed as brisket and "Dr Pepper BBQ Sauce" isn't pepper
  E('rub', 'BBQ rub', 'Herbs & spices', /\brub\b/i),
  E('bbq-sauce', 'BBQ sauce', 'Cupboard', /\bbbq sauce|barbecue sauce\b/i),
  // Meat & fish
  E('brisket', 'Brisket', 'Meat & fish', /\bbrisket\b/i),
  E('short-rib', 'Beef short rib', 'Meat & fish', /\b(short ?ribs?|beef ribs?)\b/i),
  E('steak', 'Steak', 'Meat & fish', /\b(steak|sirloin|ribeye|rump|picanha)\b/i),
  E('beef-mince', 'Beef mince', 'Meat & fish', /\bmince(d)? beef|beef mince\b/i),
  E('pork-belly', 'Pork belly', 'Meat & fish', /\bpork belly\b/i),
  E('pork-shoulder', 'Pork shoulder', 'Meat & fish', /\b(pork shoulder|pork butt|boston butt)\b/i),
  E('pork-ribs', 'Pork ribs', 'Meat & fish', /\b(pork ribs?|baby back|spare ?ribs?|rack of ribs)\b/i),
  E('gammon', 'Gammon', 'Meat & fish', /\bgammon|ham joint\b/i),
  E('sausages', 'Sausages', 'Meat & fish', /\bsausages?|chipolatas?|sausagemeat|sausage meat\b/i),
  E('bacon', 'Bacon', 'Meat & fish', /\bbacon|pancetta|lardons?|streaky\b/i),
  E('turkey', 'Turkey', 'Meat & fish', /\bturkey\b/i),
  E('chicken', 'Chicken', 'Meat & fish', /\bchicken\b/i),
  E('lamb', 'Lamb', 'Meat & fish', /\blamb\b/i),
  E('fish', 'Fish', 'Meat & fish', /\b(salmon|cod|haddock|fish|prawns?)\b/i),
  E('stock', 'Stock', 'Cupboard', /\bstock( cubes?| pots?)?\b|\bbroth\b/i),
  // Fruit & veg
  E('onion', 'Onions', 'Fruit & veg', /\b(red |white |spring )?onions?\b(?! powder| granules| salt)|\bshallots?\b/i),
  E('garlic', 'Garlic', 'Fruit & veg', /\bgarlic\b(?! powder| granules)/i),
  E('carrot', 'Carrots', 'Fruit & veg', /\bcarrots?\b/i),
  E('parsnip', 'Parsnips', 'Fruit & veg', /\bparsnips?\b/i),
  E('potato', 'Potatoes', 'Fruit & veg', /\bpotato(es)?\b/i),
  E('sprouts', 'Sprouts', 'Fruit & veg', /\bsprouts?\b/i),
  E('lemon', 'Lemons', 'Fruit & veg', /\blemons?\b(?! curd)/i),
  E('lime', 'Limes', 'Fruit & veg', /\blimes?\b/i),
  E('apple', 'Apples', 'Fruit & veg', /\bapples?\b(?! cider| juice)/i),
  E('chilli', 'Chillies', 'Fruit & veg', /\b(fresh |red |green )?chill(i|ies)\b(?! flakes| powder)/i),
  E('pepper-veg', 'Peppers', 'Fruit & veg', /\b(red|green|yellow|bell) peppers?\b/i),
  E('tomato', 'Tomatoes', 'Fruit & veg', /\btomato(es)?\b(?! ketchup| puree| purée| sauce)/i),
  E('parsley', 'Parsley', 'Fruit & veg', /\bparsley\b/i),
  E('coriander', 'Coriander', 'Fruit & veg', /\bcoriander\b(?! seeds| powder)/i),
  E('dried-herbs', 'Dried herbs', 'Herbs & spices', /\bdried\b(?! fruit)|\bmixed herbs\b|^[\d\s]*(tsp|tbsp|x)?\s*herbs\b/i),
  E('herbs-fresh', 'Fresh herbs', 'Fruit & veg', /\b(rosemary|thyme|sage|oregano|basil|mint)\b/i),
  E('dried-fruit', 'Dried fruit', 'Baking', /\b(raisins?|sultanas?|currants?|mixed peel|dried fruit|glac[eé] cherries)\b/i),
  // Dairy & eggs
  E('eggs', 'Eggs', 'Dairy & eggs', /\beggs?\b|\begg yolks?\b|\begg whites?\b/i),
  E('butter', 'Butter', 'Dairy & eggs', /\bbutter\b(?!cream|milk| beans)/i),
  E('milk', 'Milk', 'Dairy & eggs', /\b(whole |semi|skimmed )?milk\b(?! chocolate)/i),
  E('cream', 'Cream', 'Dairy & eggs', /\b(double|single|whipping|sour) cream\b|\bcr[eè]me fra[iî]che\b/i),
  E('cream-cheese', 'Cream cheese', 'Dairy & eggs', /\bcream cheese|mascarpone\b/i),
  E('cheese', 'Cheese', 'Dairy & eggs', /\b(cheddar|cheese|parmesan|gruy[eè]re|halloumi|mozzarella)\b/i),
  E('yoghurt', 'Yoghurt', 'Dairy & eggs', /\byog(h)?urt\b/i),
  // Bakery
  E('buns', 'Burger buns', 'Bakery', /\b(burger )?buns?\b|\bbrioche rolls?\b/i),
  E('puff-pastry', 'Pastry', 'Bakery', /\b(puff|shortcrust|filo) pastry\b/i),
  // Baking
  E('strong-flour', 'Strong bread flour', 'Baking', /\bstrong (white |bread )?flour|bread flour\b/i),
  E('sr-flour', 'Self-raising flour', 'Baking', /\bself[- ]raising\b/i),
  E('flour', 'Plain flour', 'Baking', /\b(plain |all[- ]purpose |gluten[- ]free )?flour\b/i),
  E('yeast', 'Yeast', 'Baking', /\byeast\b/i),
  E('baking-powder', 'Baking powder', 'Baking', /\bbaking powder\b/i),
  E('bicarb', 'Bicarbonate of soda', 'Baking', /\b(bicarb(onate)?( of soda)?|baking soda)\b/i),
  E('brown-sugar', 'Brown sugar', 'Baking', /\b(light |dark |soft )*brown sugar|muscovado|demerara\b/i),
  E('icing-sugar', 'Icing sugar', 'Baking', /\bicing sugar|powdered sugar\b/i),
  E('caster-sugar', 'Caster sugar', 'Baking', /\bcaster sugar\b/i),
  E('sugar', 'Sugar', 'Baking', /\b(granulated |white )?sugar\b/i),
  E('dark-chocolate', 'Dark chocolate', 'Baking', /\bdark chocolate\b/i),
  E('chocolate', 'Chocolate', 'Baking', /\b(milk |white )?chocolate( chunks| chips| buttons)?\b|\bkit ?kats?\b|\bkinder\b|\bcaramac\b/i),
  E('cocoa', 'Cocoa powder', 'Baking', /\bcocoa\b/i),
  E('vanilla', 'Vanilla', 'Baking', /\bvanilla\b/i),
  E('almonds', 'Ground almonds', 'Baking', /\b(ground )?almonds?\b/i),
  E('condensed-milk', 'Condensed milk', 'Baking', /\bcondensed milk\b/i),
  E('sprinkles', 'Sprinkles & decorations', 'Baking', /\bsprinkles|fondant|food colouring|edible\b/i),
  E('lemon-curd', 'Lemon curd', 'Baking', /\blemon curd\b/i),
  E('jam', 'Jam', 'Cupboard', /\bjam\b/i),
  // Herbs & spices
  E('salt', 'Salt', 'Herbs & spices', /\bsalt\b/i, true),
  E('black-pepper', 'Black pepper', 'Herbs & spices', /(?<!dr\.? ?)\b(black |white )?pepper(corns)?\b(?!s)/i, true),
  E('paprika', 'Paprika', 'Herbs & spices', /\bpaprika\b/i),
  E('garlic-powder', 'Garlic powder', 'Herbs & spices', /\bgarlic (powder|granules)\b/i),
  E('onion-powder', 'Onion powder', 'Herbs & spices', /\bonion (powder|granules)\b/i),
  E('mustard-powder', 'Mustard powder', 'Herbs & spices', /\bmustard powder|dry mustard\b/i),
  E('chilli-powder', 'Chilli powder / flakes', 'Herbs & spices', /\b(chilli|chili|cayenne)( powder| flakes)?\b|\bcayenne\b/i),
  E('cumin', 'Cumin', 'Herbs & spices', /\bcumin\b/i),
  E('cinnamon', 'Cinnamon', 'Herbs & spices', /\bcinnamon\b/i),
  E('mixed-spice', 'Mixed spice', 'Herbs & spices', /\bmixed spice|nutmeg|allspice|ginger\b/i),
  // Cupboard
  E('oil', 'Oil', 'Cupboard', /\b(olive|vegetable|sunflower|rapeseed)? ?oil\b/i, true),
  E('water', 'Water', 'Other', /\bwater\b/i, true),
  E('vinegar', 'Vinegar', 'Cupboard', /\bvinegar\b/i),
  E('ketchup', 'Ketchup', 'Cupboard', /\bketchup|tomato sauce\b/i),
  E('tomato-puree', 'Tomato purée', 'Cupboard', /\btomato pur[eé]e|tomato paste\b/i),
  E('mustard', 'Mustard', 'Cupboard', /\b(dijon|wholegrain|yellow|english)? ?mustard\b(?! powder)/i),
  E('worcestershire', 'Worcestershire sauce', 'Cupboard', /\bworcester(shire)?\b/i),
  E('honey', 'Honey', 'Cupboard', /\bhoney\b/i),
  E('maple', 'Maple syrup', 'Cupboard', /\bmaple\b/i),
  E('golden-syrup', 'Golden syrup', 'Cupboard', /\bgolden syrup|treacle|molasses\b/i),
  E('soy', 'Soy sauce', 'Cupboard', /\bsoy\b/i),
  E('hot-sauce', 'Hot sauce', 'Cupboard', /\bhot sauce|tabasco|sriracha|franks\b/i),
  E('stuffing', 'Stuffing mix', 'Cupboard', /\bstuffing\b/i),
  E('breadcrumbs', 'Breadcrumbs', 'Cupboard', /\bbreadcrumbs?\b/i),
  E('cornflour', 'Cornflour', 'Cupboard', /\bcorn ?flour|cornstarch\b/i),
  E('apple-cider', 'Apple juice / cider', 'Drinks', /\bapple (juice|cider)\b/i),
  E('dr-pepper', 'Dr Pepper', 'Drinks', /\bdr\.? ?pepper\b/i),
  E('coffee', 'Coffee', 'Drinks', /\bcoffee|espresso\b/i),
  E('alcohol', 'Booze', 'Drinks', /\b(brandy|rum|marsala|wine|beer|whisk(e)?y|bourbon|sherry|amaretto)\b/i),
];

export const STAPLES = VOCAB.filter((v) => v.staple).map((v) => v.key);

/** Every vocabulary key an ingredient line mentions (one line can mention two). */
export function keysFor(line: string): string[] {
  const out: string[] = [];
  const text = line.replace(/\(.*?\)/g, ' ');
  for (const v of VOCAB) {
    if (v.match.test(text) && !out.includes(v.key)) {
      // "brown sugar" shouldn't also count as plain sugar, etc.
      if (v.key === 'sugar' && out.some((k) => k.endsWith('-sugar'))) continue;
      if (v.key === 'flour' && out.some((k) => k.endsWith('-flour'))) continue;
      if (v.key === 'chocolate' && out.includes('dark-chocolate')) continue;
      if (v.key === 'garlic' && out.includes('garlic-powder')) continue;
      if (v.key === 'herbs-fresh' && out.includes('dried-herbs')) continue;
      out.push(v.key);
    }
  }
  // A line naming one of our own rubs or sauces is that thing, not its main ingredient
  if (out[0] === 'rub' || out[0] === 'bbq-sauce') return [out[0]];
  return out;
}

/** Which aisle an ingredient line belongs in, for the shopping list. */
export function aisleFor(line: string): Aisle {
  const key = keysFor(line)[0];
  return VOCAB.find((v) => v.key === key)?.aisle ?? 'Other';
}

export function labelFor(key: string): string {
  return VOCAB.find((v) => v.key === key)?.label ?? key;
}
