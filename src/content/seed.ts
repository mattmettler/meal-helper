import type { Pair, Seed, StepId } from '../logic/types'

export interface SeedEntry {
  name: string
  id?: string
  note?: string
  tips: string[]
  doesntGoWith?: string[]
}

const ENTRIES: Record<StepId, SeedEntry[]> = {
  starch: [
    { name: 'Pasta', tips: ['Store leftover pasta without sauce/toppings to keep it firm/chewy, then saute in a little oil in a pan to heat up to maintain texture'] },
    { name: 'Rice', tips: ['Start the rice cooker earlier in the day, it will keep the rice warm and ready to go', 'Use day-old rice to get good chewy fried rice'] },
    { name: 'Soup/Chili', tips: ['Cook add-ins in pot first, then add the base for extra roastiness'] },
    { name: 'Frozen Pizza', tips: ['Extra toppings can go on before (raw) or after (cooked) cooking pizza, but think about how much oil or water they might release if cooking along with it. Keep everything really thin.'] },
    { name: 'Quinoa', note: 'like rice, with protein and texture!', tips: ['Use broth instead of water to cook for extra flavor'] },
    { name: 'Potatoes', tips: ['Cube, oil salt and pepper, roast at 425 for 20-25 mins'] },
  ],
  greens: [
    { name: 'Broccoli', tips: ['425F in oven for 15+min to roast', 'In pan with a lil water, cover til boiling to steam, then uncover, cook off liquid, add oil, and saute'], doesntGoWith: ['Frozen Pizza'] },
    { name: 'Bok Choy', tips: ['Cook high heat for a short time, will release a ton of water otherwise.', 'Can also separate stems and greens and slice, cook stems in with onions, greens go in at the end like spinach'], doesntGoWith: ['Pasta', 'Frozen Pizza'] },
    { name: 'Asparagus', tips: ['If sauteeing, throw in a bit after onions/mushrooms', 'If baking, 400F for 10-12 mins'] },
    { name: 'Tuscan Kale', tips: ['Remove stem, can be diced and cooked in with onions', 'Greens are a little tough and should be cooked a bit towards the end'], doesntGoWith: ['Frozen Pizza'] },
    { name: 'Chard', tips: ['Remove stem, can be diced and cooked in with onions', 'Greens are quite tender, cook a bit but not much'] },
    { name: 'Zucchini', tips: ['Ideally bake or sear in a pan like little steaks, otherwise they release a ton of water and can get soggy'] },
  ],
  protein: [
    { name: 'Chicken', tips: ['Thighs are best for sauteeing into stuff, breast gets dry very easily', 'Try not to cook from frozen if possible, throw in fridge night before or on counter earlier in the day', 'Cook on high heat undisturbed to get browning. Remove cooked chicken and cook any veggies in the browning and chicken fat before adding back in'] },
    { name: 'Ground Turkey', tips: ['Try not to cook from frozen if possible, throw in fridge night before or on counter earlier in the day', 'Cook on high heat undisturbed to get browning. Once browned, throw in veggies and cook alongside'] },
    { name: 'Tofu', tips: ["Ideally press, cube, and then toss in 1:1:1 TBSP oil/soy sauce/cornstarch and bake at 425 until it's as browned as you want (20-45 mins)"], doesntGoWith: ['Pasta'] },
    { name: 'Ground Beef', tips: ['Try not to cook from frozen if possible, throw in fridge night before or on counter earlier in the day', 'Cook on high heat undisturbed to get browning. Once browned, throw in veggies and cook alongside'] },
    { name: 'Impossible Meat', tips: ['Try not to cook from frozen if possible, throw in fridge night before or on counter earlier in the day', 'Cook on high heat undisturbed to get browning. Once browned, throw in veggies and cook alongside'] },
    { name: 'Eggs', tips: ['Move veggies to side of pan and fry scramble the eggs on the other right before serving'], doesntGoWith: ['Frozen Pizza', 'Pasta'] },
  ],
  veggies: [
    { name: 'Onions', tips: ['Always cook down onions before adding other veggies, they take the longest and need space to release and cook off liquid'] },
    { name: 'Carrots', tips: ['Carrots can go in anywhere from a bit after onions to raw depending on desired texture. Vary size/shape for an additional texture lever.'] },
    { name: 'Mushrooms', tips: ['Mushrooms can go in as early as onions and also release a lot of liquid'] },
    { name: 'Garlic', tips: ['Garlic can burn if it goes in too early but if heat is gentle or there is always enough liquid to keep the heat down, it will infuse more flavor'] },
    { name: 'Bell Peppers', note: "the devil's vegetable", tips: ["Cook or don't per preferred flavor and texture"] },
  ],
  sauces: [
    { name: 'Tomato Sauce', note: 'classic sauce base', tips: ["Don't wait until the very end to add, let the other flavors simmer in it and taste in case it needs salt or acid"], doesntGoWith: ['Rice', 'Soup/Chili', 'Hoisin', 'Soy Sauce/Tamari', 'Rice Vinegar', 'Peanut Butter'] },
    { name: 'Pesto', note: 'full flavored, good alone', tips: ['An easy standalone sauce that can just be added at the very end'], doesntGoWith: ['Rice', 'Soup/Chili', 'Tomato Sauce', 'Yogurt', 'Hoisin', 'Soy Sauce/Tamari', 'Rice Vinegar', 'Honey', 'Peanut Butter', 'Sriracha/Sambal Olek'] },
    { name: 'Hot Sauce', note: 'adds spiciness', tips: ['Many varieties, make sure you consider the additional flavors a given hot sauce might add'], doesntGoWith: ['Sriracha/Sambal Olek'] },
    { name: 'Yogurt', note: 'adds creaminess', tips: ['A little bit can make any sauce thicker and creamy'] },
    { name: 'Hoisin', note: 'sweet and garlicy', tips: ['Can sometimes be overly sweet, but a good base to build upon'], doesntGoWith: ['Soy Sauce/Tamari'] },
    { name: 'Soy Sauce/Tamari', note: 'umami and SALTY', tips: ['Adds a lot of umami but also a lot of salt, careful how much additional salt you add while cooking if you are going to use soy sauce'], doesntGoWith: ['Hoisin'] },
    { name: 'Rice Vinegar', note: 'gentle acidity', tips: ['A little adds some neutral brightness and can help cut richness, saltiness, and sweetness'], doesntGoWith: ['Lime/Lemon Juice', 'Apple Cider Vinegar'] },
    { name: 'Lime/Lemon Juice', note: 'citric acidity', tips: ['A little adds some citric brightness and can help cut richness, saltiness, and sweetness'], doesntGoWith: ['Rice Vinegar', 'Apple Cider Vinegar'] },
    { name: 'Apple Cider Vinegar', note: 'fruity acidity', tips: ['A little adds some fruity brightness and can help cut richness, saltiness, and sweetness'], doesntGoWith: ['Rice Vinegar', 'Lime/Lemon Juice'] },
    { name: 'Honey', note: 'floral sweetness', tips: ['Add in tiny increments, can easily overpower a sauce'] },
    { name: 'Peanut Butter', note: 'adds nutty creaminess', tips: ['Add in tiny increments, can easily overpower a sauce'] },
    { name: 'Sriracha/Sambal Olek', note: 'adds asian spiciness', tips: ['Personally prefer sambal olek as it is a more neutral taste/spice'], doesntGoWith: ['Hot Sauce'] },
  ],
  garnish: [
    { name: 'Green Onions', note: 'tiny bright crunch', tips: ['Add raw at the end or cook a little at the end. White part is more mild.'] },
    { name: 'Pickled Onions', note: 'acidic crunch, lightly sweet', tips: ['Toss onions in vinegar and a little salt and a little sugar to pickle. Boil the vinegar/salt/sugar first and pour over onions for an even faster pickle.'] },
    { name: 'Cilantro', note: 'herbacious goodness', tips: ['Stems taste the same as the leaves, only difference is texture.'] },
    { name: 'Sesame seeds', note: 'minimal flavor; texture and good fats', tips: ['Can toast in a dry pan over medium heat until golden for a toastier flavor.'] },
    { name: 'Peanuts', note: 'nutty crunch, lil protein', tips: ['Can toast in a dry pan over medium heat until golden for a toastier flavor.'], doesntGoWith: ['Frozen Pizza', 'Tomato Sauce'] },
  ],
}

const STEP_ORDER: StepId[] = ['starch', 'greens', 'protein', 'veggies', 'sauces', 'garnish']

const kebab = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function buildSeed(entries: Record<StepId, SeedEntry[]>): Seed {
  const seed: Seed = { options: [], pairs: [], tips: [] }
  const idByName = new Map<string, string>()
  const usedIds = new Set<string>()
  for (const stepId of STEP_ORDER) {
    for (const entry of entries[stepId]) {
      const id = entry.id ?? `${stepId}.${kebab(entry.name)}`
      if (idByName.has(entry.name)) throw new Error(`Seed option name "${entry.name}" is used more than once`)
      if (usedIds.has(id)) throw new Error(`Seed option id "${id}" is used more than once (option "${entry.name}")`)
      usedIds.add(id)
      idByName.set(entry.name, id)
      seed.options.push({ id, stepId, name: entry.name, ...(entry.note ? { note: entry.note } : {}) })
      entry.tips.forEach((text, i) => seed.tips.push({ id: `${id}#${i + 1}`, optionId: id, text }))
    }
  }
  const idFor = (name: string) => {
    const id = idByName.get(name)
    if (!id) throw new Error(`Seed clash names unknown option "${name}"`)
    return id
  }
  const seen = new Set<string>()
  for (const stepId of STEP_ORDER) {
    for (const entry of entries[stepId]) {
      for (const other of entry.doesntGoWith ?? []) {
        const pair: Pair = { a: idFor(entry.name), b: idFor(other) }
        const key = [pair.a, pair.b].sort().join('|')
        if (!seen.has(key)) {
          seen.add(key)
          seed.pairs.push(pair)
        }
      }
    }
  }
  return seed
}

export const SEED: Seed = buildSeed(ENTRIES)
