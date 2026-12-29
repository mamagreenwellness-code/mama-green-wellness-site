/* =====================================================================
   Mama Green Wellness — product & ecosystem data (Expo edition)
   One reusable record shape powers: marketplace, product pages, search,
   recommendations, Build a Box, My Home and Ask Mama.
   SOURCE OF TRUTH: the shared MGW WEB Google Drive
     - "Master Product Catalog" sheet (10 concept rows, no SKUs/prices)
     - "Product & Brand Partner Pipeline | Fella Research" > Shortlist 20
       (brand list prices taken from official pages, accessed 14 Dec 2026)
     - "Mama Green Kitchen – Brand Story" (founder's own words)
   RULES: nothing here is Mama Green Approved. Certifications are listed
   only as "brand-stated" unless verified. No reviews, stock or partnerships
   are invented. Unconfirmed partner items carry example:true.
   ===================================================================== */
const DEPTS={
 kitchen:{name:'Kitchen',ico:'kitchen',line:'Cookware, storage and tools for the heart of the home.',img:'kitchen-laugh.jpg'},
 pantry:{name:'Pantry',ico:'pantry',line:'Seasonings, teas, beans and the staples Mama cooks with.',img:'hibiscus-tin-labeled.jpg'},
 body:{name:'Body',ico:'body',line:'For the sink, the shower and the bath shelf.',img:'handwash.jpg'},
 household:{name:'Household',ico:'home',line:'Cleaning, paper and air for a calmer home.',img:'towels.jpg'},
 guides:{name:'Guides & Kits',ico:'guides',line:'Recipes, lessons and DIY kits from Mama\'s kitchen.',img:'citrus-salad.jpg'}
};
const STATUS={
 concept:{l:'Concept',d:'An idea in development. Not for sale.'},
 review:{l:'Under review',d:'Being checked against the Mama Standard.'},
 conditional:{l:'Conditional',d:'Open questions must be answered before it can be listed.'},
 approved:{l:'Mama Green Approved',d:'Founder sign-off on this exact product.'}
};
/* r(): builds a full record so every product has every field. */
function r(o){return Object.assign({brand:'',variant:'',cat:'',img:null,alt:null,pack:'jar',c1:'#00674B',c2:'#E0F391',
 price:null,qty:'',ingredients:'To be confirmed.',usage:'To be confirmed.',certs:[],packaging:'To be confirmed.',dims:'Not yet measured.',
 availability:'Not for sale yet',supplier:'',origin:'Unknown',status:'review',std:{body:'',home:'',earth:''},concerns:'',
 learn:[],sub:false,related:[],example:true,approved:false,src:''},o)}
const PRODUCTS=[
 /* ---- Mama Green own line (catalog concepts) ---- */
 r({id:'sunday-greens',brand:'Mama Green Kitchen',name:'Sunday Greens Seasoning',variant:'Pilot blend · jar size to be set',dept:'pantry',cat:'Seasonings',img:'sunday-greens.jpg',alt:'citrus-salad.jpg',pack:'jar',c1:'#E12B36',c2:'#65B72E',
  short:'Mama\'s pantry blend for a Sunday pot of greens.',usage:'Try a pinch in one spoonful of greens first. Taste, then decide.',ingredients:'Blend not yet approved. Full ingredient list will be printed on the jar before launch.',
  status:'conditional',std:{body:'Whole-plant Sunday ritual; salt and additive limits still being set.',home:'One jar sized for a family kitchen.',earth:'Depends on final sourcing and packaging.'},concerns:'Blend, salt, allergens, label, shelf life, packaging and price are still open.',
  sub:true,example:false,learn:['greens'],related:['moro-beans','turmeric','cast-iron'],src:'Catalog + Fella Shortlist MGW-01'}),
 r({id:'taco-kit',brand:'Mama Green Kitchen',name:'Meatless Taco Spice Kit',variant:'Kit contents in testing',dept:'guides',cat:'DIY Kits',img:'citrus-salad.jpg',pack:'box',c1:'#65B72E',c2:'#E12B36',
  short:'Build a taco night around mushrooms and beans.',usage:'Brown mushrooms in small batches to build flavor.',status:'concept',example:false,learn:['tacos'],related:['moro-beans','black-beans','cast-iron'],src:'Catalog concept'}),
 r({id:'hibiscus',brand:'Mama Green Kitchen',name:'Hibiscus Tea',variant:'Loose flower · size to be set',dept:'pantry',cat:'Teas & Herbs',img:'hibiscus-tin-labeled.jpg',alt:'hibiscus-glass.jpg',pack:'tin',c1:'#E12B36',c2:'#E0F391',
  short:'A tart, ruby-red cup, warm or iced.',usage:'Compare a warm cup with a chilled glass. Check with your doctor about hibiscus if you take blood pressure medicine.',status:'concept',example:false,sub:true,learn:['hibiscus'],related:['hibiscus-frontier','peppermint','glass-storage'],src:'Catalog concept'}),
 r({id:'peppermint',brand:'Mama Green Kitchen',name:'Dried Peppermint Leaf',variant:'Loose leaf · size to be set',dept:'pantry',cat:'Teas & Herbs',pack:'bag',c1:'#008653',c2:'#E0F391',
  short:'Loose peppermint leaf for a minty cup of tea.',usage:'Use a strainer you already own.',status:'concept',example:false,sub:true,related:['hibiscus'],src:'Catalog concept'}),
 r({id:'label-kit',brand:'Mama Green Kitchen',name:'Kitchen Label-Reading Kit',variant:'Worksheet + components in testing',dept:'guides',cat:'DIY Kits',pack:'box',c1:'#00674B',c2:'#E0F391',
  short:'Compare two household labels before your next grocery run.',usage:'Circle the surfaces each product lists.',status:'concept',example:false,learn:['labels'],related:['concentrate','castile'],src:'Catalog concept'}),
 r({id:'flavor-guide',brand:'Mama Green Kitchen',name:'Flavor Without Faux Meat',variant:'Digital guide',dept:'guides',cat:'Digital Guides',img:'kitchen-laugh.jpg',pack:'book',c1:'#E0F391',c2:'#00674B',
  short:'Big flavor from beans, mushrooms and spices. No imitation meat needed.',usage:'Make two small batches and compare the seasoning.',status:'concept',example:false,learn:['tacos','greens'],related:['taco-kit','moro-beans'],src:'Catalog concept'}),
 r({id:'soap',brand:'Partner maker',name:'Handmade Soap Bar',variant:'Maker to be confirmed',dept:'body',cat:'Bath',img:'soap-dish.jpg',alt:'handwash.jpg',pack:'bar',c1:'#E0F391',c2:'#65B72E',
  short:'A simple bar for everyday handwashing.',usage:'Let the bar drain between uses.',status:'concept',related:['castile','shampoo-bar'],src:'Catalog concept'}),
 r({id:'body-butter',brand:'Partner maker',name:'Body Butter',variant:'Formula to be confirmed',dept:'body',cat:'Skin',img:'face-wash.jpg',pack:'pot',c1:'#FBF6E9',c2:'#E12B36',
  short:'A rich body butter for a simple after-bath routine.',usage:'Read the label for fragrance and storage information.',status:'concept',related:['soap','castile'],src:'Catalog concept'}),
 /* ---- Fella Research Shortlist 20 (brand list prices from official pages, 14 Dec 2026) ---- */
 r({id:'hibiscus-frontier',brand:'Frontier Co-op',name:'Hibiscus Flowers, Cut & Sifted',variant:'Organic Fairtrade · 1 lb bulk',dept:'pantry',cat:'Teas & Herbs',pack:'bag',c1:'#E12B36',c2:'#FBF6E9',
  price:{amt:21.32,per:'1 lb'},qty:'1 lb',ingredients:'Hibiscus flowers, cut and sifted.',usage:'Unsweetened tea, hot or iced.',certs:['Organic and Fairtrade (in official product name; certificates not yet reviewed)'],packaging:'Bulk bag',origin:'Origin not published',supplier:'Frontier Co-op',
  std:{body:'Unsweetened tea ritual.',home:'Bulk size; consumer size still to decide.',earth:'Organic + Fairtrade named.'},concerns:'Official origin, allergen and testing documents; consumer size.',sub:true,related:['hibiscus','peppermint'],src:'Fella Shortlist MGW-02'}),
 r({id:'turmeric',brand:'Diaspora Co.',name:'Pragati Turmeric',variant:'45 g tin',dept:'pantry',cat:'Seasonings',pack:'tin',c1:'#F2B51D',c2:'#00674B',
  price:{amt:12.50,per:'45 g'},qty:'45 g',ingredients:'Single-origin turmeric.',origin:'Vijayawada, India (Kasaraneni family farm)',supplier:'Diaspora Co.',packaging:'Tin',certs:['Not USDA Organic (stated by brand)'],
  std:{body:'Whole spice for dals and rice.',home:'Small tin, easy shelf fit.',earth:'Regenerative claims not audited.'},concerns:'Lead testing, wage and curcumin documents.',sub:true,related:['sunday-greens','moro-beans'],src:'Fella Shortlist MGW-03'}),
 r({id:'moro-beans',brand:'Rancho Gordo',name:'Moro Beans, Dried',variant:'1 lb bag',dept:'pantry',cat:'Beans & Legumes',pack:'bag',c1:'#7A4A2A',c2:'#E0F391',
  price:{amt:7.50,per:'1 lb'},qty:'1 lb',ingredients:'Dried Moro beans.',origin:'Variety from Puebla, Mexico; lot origin unknown',supplier:'Rancho Gordo',packaging:'Bag (material to confirm)',
  std:{body:'Whole legume for a pot of beans.',home:'Pantry staple.',earth:'Heirloom variety.'},concerns:'Lot origin, growing practices, bag material.',sub:true,learn:['tacos'],related:['sunday-greens','cast-iron','taco-kit'],src:'Fella Shortlist MGW-04'}),
 r({id:'black-beans',brand:'A Dozen Cousins',name:'Cuban Black Beans',variant:'12-pack, ready to eat',dept:'pantry',cat:'Beans & Legumes',pack:'pouch',c1:'#1D1D1B',c2:'#F2B51D',
  price:{amt:45,per:'12-pack'},qty:'12 pouches',ingredients:'Beans with sofrito and avocado oil; full panel not yet verified.',supplier:'A Dozen Cousins',packaging:'Pouch',status:'conditional',
  std:{body:'Convenient seasoned beans.',home:'Fast weeknight meal.',earth:'Pouch packaging is a concern.'},concerns:'Label, sodium, pouch material, stock.',related:['moro-beans','taco-kit'],src:'Fella Shortlist MGW-05'}),
 r({id:'cast-iron',brand:'Lodge',name:'Cast Iron Baker\'s Skillet',variant:'10.25 in',dept:'kitchen',cat:'Cookware',pack:'skillet',c1:'#2A2A28',c2:'#E0F391',
  price:{amt:29.95,per:'each'},qty:'1',ingredients:'Cast iron, vegetable-oil seasoning.',origin:'Made in USA (verified on brand page)',supplier:'Lodge',packaging:'To be confirmed',
  std:{body:'No PFAS coating claim.',home:'Cornbread, baking, everyday.',earth:'Lifetime piece.'},concerns:'Seasoning oil detail, wholesale, freight.',related:['sunday-greens','stainless-pan'],src:'Fella Shortlist MGW-06'}),
 r({id:'stainless-pan',brand:'Tramontina',name:'Tri-Ply Stainless Fry Pan',variant:'10 in',dept:'kitchen',cat:'Cookware',pack:'pan',c1:'#B9C2C0',c2:'#00674B',
  price:{amt:44.95,per:'each'},qty:'1',ingredients:'Aluminum core, 18/10 stainless steel.',supplier:'Tramontina',certs:['NSF (brand-stated; certificate not reviewed)'],
  std:{body:'Uncoated stainless.',home:'Everyday searing.',earth:'Durable.'},concerns:'Origin, nickel guidance, warranty.',related:['cast-iron','glass-storage'],src:'Fella Shortlist MGW-07'}),
 r({id:'glass-storage',brand:'Pyrex',name:'Freshlock Glass Storage Set',variant:'10-piece',dept:'kitchen',cat:'Storage',pack:'container',c1:'#9FD3E8',c2:'#00674B',
  price:{amt:31.49,per:'10-pc set'},qty:'10 pieces',ingredients:'Glass; lid material not stated.',supplier:'Pyrex',status:'conditional',
  std:{body:'Glass food contact.',home:'Meal prep.',earth:'Plastic lids are a concern.'},concerns:'Lid polymer, glass type, replacement lids.',related:['dishcloth','stainless-pan'],src:'Fella Shortlist MGW-08'}),
 r({id:'dish-brush',brand:'Full Circle',name:'Foam Alone Dish Brush',variant:'Replaceable head',dept:'kitchen',cat:'Tools',pack:'brush',c1:'#C8A56A',c2:'#65B72E',
  price:{amt:13.99,per:'each'},qty:'1',ingredients:'Bamboo, plant plastic, plant fiber, recycled plastic.',supplier:'Full Circle',status:'conditional',
  std:{body:'Less soap claim.',home:'Replaceable head.',earth:'Some plastic remains.'},concerns:'Polymer identities, coating, head price.',sub:true,related:['dishcloth','unpaper'],src:'Fella Shortlist MGW-09'}),
 r({id:'dishcloth',brand:'Three Bluebirds',name:'Swedish Dishcloth',variant:'Single cloth',dept:'kitchen',cat:'Cloths',pack:'cloth',c1:'#F6B5C8',c2:'#65B72E',
  price:{amt:6.95,per:'each'},qty:'1',ingredients:'70% cellulose, 30% organic cotton.',origin:'Designed and printed in Connecticut',supplier:'Three Bluebirds',certs:['Organic cotton (brand-stated)'],
  std:{body:'Washable cloth.',home:'Replaces paper towels and sponges.',earth:'Compostable claim, conditions apply.'},concerns:'Cellulose source, lifespan, compost conditions.',sub:true,related:['unpaper','dish-brush'],src:'Fella Shortlist MGW-10'}),
 r({id:'shampoo-refill',brand:'Plaine Products',name:'Shampoo, Refillable Aluminum',variant:'16 oz · unscented option',dept:'body',cat:'Hair',pack:'bottle',c1:'#D9DCDB',c2:'#00674B',
  price:{amt:33,per:'16 oz refill'},qty:'16 oz',ingredients:'Aloe-based; full ingredient list on brand page.',supplier:'Plaine Products',origin:'US-manufactured; maker unknown',status:'conditional',
  std:{body:'Sulfate-free.',home:'Refill system.',earth:'Returnable aluminum.'},concerns:'Pump liner, return rate, claims.',sub:true,related:['shampoo-bar','castile'],src:'Fella Shortlist MGW-11'}),
 r({id:'shampoo-bar',brand:'Ethique',name:'Hydrating Shampoo Bar',variant:'110 g',dept:'body',cat:'Hair',pack:'bar',c1:'#7FC6A4',c2:'#FBF6E9',
  price:{amt:14,per:'110 g'},qty:'110 g',ingredients:'Sodium coco-sulfate first; full ingredient list on brand page.',supplier:'Ethique',status:'conditional',
  std:{body:'Solid bar.',home:'No bottle.',earth:'Compostable pack claim.'},concerns:'Sulfate-free claim conflicts with first ingredient; mica; compost certificate.',related:['shampoo-refill','soap'],src:'Fella Shortlist MGW-12'}),
 r({id:'toothpaste-bits',brand:'Bite',name:'Toothpaste Bits with Fluoride',variant:'248 bits',dept:'body',cat:'Oral care',pack:'jar',c1:'#FBF6E9',c2:'#008653',
  price:{amt:32,per:'subscription'},qty:'248 bits',ingredients:'Fluoride 0.76%; glass jar (brand-stated).',supplier:'Bite',
  std:{body:'Tablet toothpaste.',home:'Refill jar.',earth:'Avoids tubes.'},concerns:'Drug-facts label, child warnings, refill pouch.',sub:true,related:['castile'],src:'Fella Shortlist MGW-13'}),
 r({id:'castile',brand:'Dr. Bronner\'s',name:'Unscented Pure-Castile Soap',variant:'32 oz',dept:'body',cat:'Bath',img:'handwash.jpg',pack:'bottle',c1:'#E8E2D0',c2:'#1D5AA6',
  price:{amt:17.19,per:'32 oz'},qty:'32 oz',ingredients:'Organic oils castile soap.',origin:'Palm: Colombia; olive: Palestine/Israel (brand claims)',supplier:'Dr. Bronner\'s',status:'conditional',
  std:{body:'Unscented concentrate.',home:'Multi-use.',earth:'Plastic bottle.'},concerns:'Current label, recycled bottle, palm policy.',sub:true,related:['soap','concentrate'],src:'Fella Shortlist MGW-14'}),
 r({id:'tablet-trio',brand:'Blueland',name:'Tablet Trio Kit',variant:'Laundry, dish and toilet',dept:'household',cat:'Cleaning',pack:'box',c1:'#BFE1F2',c2:'#00674B',
  price:{amt:58,per:'kit'},qty:'Kit',ingredients:'Full ingredient list not on kit page.',supplier:'Blueland',status:'conditional',
  std:{body:'Compact tablets.',home:'Less clutter.',earth:'PVA-free claim; industrial-compost packaging.'},concerns:'Full ingredients, fragrance, compost certifier.',sub:true,related:['concentrate','unpaper'],src:'Fella Shortlist MGW-15'}),
 r({id:'bamboo-tp',brand:'Who Gives A Crap',name:'Bamboo Toilet Paper',variant:'48 double-length rolls',dept:'household',cat:'Paper',img:'paper-towels.jpg',pack:'roll',c1:'#FBF6E9',c2:'#E12B36',
  price:{amt:75,per:'48 rolls'},qty:'48 rolls',ingredients:'100% bamboo, 3-ply; chlorine-dioxide whitening.',supplier:'Who Gives A Crap',status:'conditional',
  std:{body:'No inks or dyes claim.',home:'Big rolls.',earth:'Bamboo vs recycled still being compared.'},concerns:'FSC, PFAS, origin, freight.',sub:true,related:['unpaper','tablet-trio'],src:'Fella Shortlist MGW-16'}),
 r({id:'concentrate',brand:'Branch Basics',name:'The Concentrate',variant:'33.8 oz',dept:'household',cat:'Cleaning',img:null,pack:'bottle',c1:'#FBF6E9',c2:'#00674B',
  price:{amt:55,per:'33.8 oz'},qty:'33.8 oz',ingredients:'Decyl glucoside and more; confirm on label.',supplier:'Branch Basics',status:'conditional',
  std:{body:'One concentrate, many dilutions. Not a disinfectant.',home:'Replaces a cabinet of sprays.',earth:'Plastic bottle.'},concerns:'Full ingredients, bottle plastic, claims.',sub:true,learn:['labels'],related:['tablet-trio','castile'],src:'Fella Shortlist MGW-17'}),
 r({id:'unpaper',brand:'Marley\'s Monsters',name:'Organic UNpaper Towels',variant:'12-pack',dept:'household',cat:'Paper',img:'towels.jpg',pack:'cloth',c1:'#E0F391',c2:'#00674B',
  price:{amt:50,per:'12-pack'},qty:'12 towels',ingredients:'Organic cotton flannel.',origin:'Handmade in Eugene, Oregon',supplier:'Marley\'s Monsters',certs:['Organic (brand-stated)'],
  std:{body:'Washable towels.',home:'Laundry system.',earth:'Replaces paper towels.'},concerns:'Organic certifier, thread and dyes, wholesale.',related:['dishcloth','bamboo-tp'],src:'Fella Shortlist MGW-18'}),
 r({id:'water-pitcher',brand:'Clearly Filtered',name:'Filtered Water Pitcher',variant:'80 oz',dept:'kitchen',cat:'Water',pack:'pitcher',c1:'#BFE1F2',c2:'#00674B',
  price:{amt:110,per:'each'},qty:'80 oz',ingredients:'Tritan plastic; proprietary filter media.',supplier:'Clearly Filtered',status:'conditional',certs:['NSF 42/372 scope (brand-stated)'],
  std:{body:'Water filtration, no install.',home:'Counter or fridge.',earth:'Plastic and filter disposal.'},concerns:'Verify NSF scope and lab reports; filter price.',sub:true,related:['glass-storage'],src:'Fella Shortlist MGW-19'}),
 r({id:'air-purifier',brand:'Blueair',name:'Blue Pure 411i+ Max Air Purifier',variant:'Compact',dept:'household',cat:'Air',pack:'purifier',c1:'#D9DCDB',c2:'#1D5AA6',
  price:{amt:135.99,per:'each'},qty:'1',ingredients:'Electrostatic + mechanical filtration.',supplier:'Blueair',status:'conditional',
  std:{body:'Particle reduction.',home:'Quiet and compact.',earth:'Filter replacement cost.'},concerns:'Exact model certifications, ozone, app privacy, filter cost.',sub:true,related:['water-pitcher'],src:'Fella Shortlist MGW-20'})
];
const byId=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));

/* ---- Education: Mama Notes ---- */
const NOTES=[
 {id:'greens',t:'Before you season the whole pot',k:'Pantry',img:'citrus-salad.jpg',tag:'Make It Meatless',body:'Season one spoonful first. Taste it, then decide. That\'s how Mama always did it.'},
 {id:'hibiscus',t:'A pitcher of hibiscus for the week',k:'Drinks',img:'hibiscus-glass.jpg',tag:'Sunday Prep',body:'Brew it strong, pour it over ice, add a sprig of mint.'},
 {id:'tacos',t:'Oyster mushroom tacos, Mama\'s favorite',k:'Kitchen',img:'citrus-salad.jpg',tag:'Make It Meatless',body:'Brown mushrooms in small batches. Crowding the pan steams them instead.'},
 {id:'table',t:'Cooking together, laughing louder',k:'Table',img:'kitchen-laugh.jpg',tag:'Family Style',body:'A home-cooked meal from the heart brings people together.'},
 {id:'reset',t:'The five-minute sink reset',k:'Home',img:'towels.jpg',tag:'Small Habits',body:'One surface a day. Tonight, the kitchen sink.'},
 {id:'labels',t:'Read two labels side by side',k:'Home',img:'handwash.jpg',tag:'Small Habits',body:'Circle the surfaces each product lists, then compare.'}
];

/* ---- Mama Green Kitchen: provider profile (reusable template) ---- */
const PROVIDERS=[
 {id:'mama-green-kitchen',name:'Mama Green Kitchen',type:'Plant-based kitchen · juice resets · meal prep',city:'Atlanta, GA',img:'patio-sip.jpg',hero:'kitchen-laugh.jpg',founder:'Empress Satis',verified:false,
  lead:'Cold-pressed juices, juice resets and plant-based meal prep from the kitchen where Mama Green began.',
  services:[
   {n:'Juice resets',d:'Guided cleanse days built from Mama\'s cold-pressed juices. Programs, lengths and pricing to be announced.',ico:'drinks'},
   {n:'Meal prep',d:'Weekly plant-based meal prep for individuals and families. Menus and delivery area to be announced.',ico:'kitchen'},
   {n:'Fresh juices',d:'Cold-pressed, no added sugar, handcrafted in small batches in Atlanta.',ico:'pantry'}],
  juices:[{n:'Electric Apple',d:'The first one. Made after she found out what was really in store-bought apple juice.'},{n:'Vacay',d:'Tropical fruits sweetened with dates. "A vacay without the hidden fees."'}],
  quote:'I want people to say it felt like love on a plate.',
  where:'Reported distribution through Get Fruity Cafe and YOL Juice Market, across eight Atlanta stores. Store addresses will be added once verified.',
  contact:'Booking opens soon. Use the partner form to reach the team.'}
];

/* ---- Mama Green Grow: three founding campaign slots (ILLUSTRATIVE) ---- */
const CAMPAIGNS=[
 {id:'slot-1',slot:'Founding Campaign 01',title:'A small-batch pantry staple',cat:'Pantry',img:'sunday-greens.jpg',founder:'Founder to be announced',goal:15000,raised:9600,backers:212,days:21,
  story:'An Atlanta maker scaling a family recipe from farmers-market table to a shelf-stable jar.',
  tiers:[['$15','A thank-you note and early updates'],['$35','First-run jar + founder\'s recipe card'],['$90','Three jars + a seat at the launch tasting']],
  ms:[['Recipe locked','done'],['Label and lab review','now'],['First production run','next'],['Ship to backers','next'],['Marketplace review','next']],eta:'Spring 2027 (illustrative)',
  updates:['Tasting panel #2 complete. Salt level lowered after feedback.','Label draft sent for review.']},
 {id:'slot-2',slot:'Founding Campaign 02',title:'A refillable body-care line',cat:'Body',img:'soap-stack.jpg',founder:'Founder to be announced',goal:25000,raised:11250,backers:148,days:34,
  story:'A local soap maker moving to refillable packaging and a returnable-container program.',
  tiers:[['$20','Two bars + updates'],['$50','Starter refill set'],['$120','Refill set + hands-on workshop']],
  ms:[['Formula finalized','done'],['Packaging prototype','now'],['Refill pilot','next'],['Ship to backers','next'],['Marketplace review','next']],eta:'Summer 2027 (illustrative)',
  updates:['Prototype tins arrived. Testing lid seals this week.']},
 {id:'slot-3',slot:'Founding Campaign 03',title:'A home-cleaning concentrate',cat:'Household',img:'paper-towels.jpg',founder:'Founder to be announced',goal:20000,raised:4200,backers:61,days:45,
  story:'A chemist-founder building a plant-based, fragrance-free cleaner with clear, public ingredients.',
  tiers:[['$18','Sample + updates'],['$45','Full-size concentrate + glass bottle'],['$100','Year of refills, early pricing']],
  ms:[['Safety data review','now'],['Pilot batch','next'],['Third-party testing','next'],['Ship to backers','next'],['Marketplace review','next']],eta:'Fall 2027 (illustrative)',
  updates:['Ingredient list published for community comment.']}
];

/* ---- Creative asset system: 8 editorial collections (80 images planned) ---- */
const COLLECTIONS=[
 ['The Woman Behind the Wellness','chef.jpg',1],['Love Is a Daily Necessity','hero-table.jpg',1],['The House','kitchen-laugh.jpg',1],['Care Is the Standard','handwash.jpg',1],
 ['Made for Your House','towels.jpg',1],['Good Things Grow Together','kitchen-laugh.jpg',1],['Garden to Table','citrus-salad.jpg',2],['The Future We\'re Growing','patio-sip.jpg',0]
];

/* ---- Partner interests ---- */
const PARTNER_TYPES=['Wellness product brand','Manufacturer','Private-label supplier','Packaging company','Distribution partner','Wellness service provider','Educational institution','Community organization','Emerging entrepreneur'];

/* ---- Mama Green Grow featured business (real; details pending from the founder) ---- */
const GROW_FEATURE={name:'Factor Herbals',kicker:'Founding Grow partner · preview',
 lead:'Factor Herbals is the first business we are growing together. This is a preview of what a Mama Green Grow page will look like for a founder: their story, their products, their campaign and a path onto our shelf.',
 pending:'Founder story, products, photos and campaign details are being prepared with the Factor Herbals team. Nothing here is a live campaign, and no money is taken.'};
const SOCIAL={instagram:''};
const CALENDLY=''; /* paste the Calendly booking link here */
const BOOK_URL=()=>CALENDLY||'#/consult';

/* =====================================================================
   WEBSITE COMPLETION (12-16 directive): new departments, products,
   services, standards, editorial, Factor Herbals campaign.
   Rule: no invented ingredients, weights, prices, certifications or
   health outcomes. Unconfirmed details read "To be confirmed" and live
   in the admin fields below until the business fills them in.
   ===================================================================== */
DEPTS.pantry.img='seasonings-labeled.jpg';
DEPTS.pantry.line='Signature seasonings, teas, beans and the staples for plant-forward cooking.';
Object.assign(DEPTS,{
 reset:{name:'Mama Green Reset',ico:'drinks',line:'One, two and three-day juice resets from Mama Green Kitchen.',img:'juice-reset-labeled.jpg'},
 lifestyle:{name:'Lifestyle',ico:'box',line:'Reusable goods that carry the message wherever you go.',img:'tote-1.jpg'}
});
const TBC='To be confirmed before publication.';
const SEASON=(id,name,variant,short,story,line,pairs)=>r({id,brand:'Mama Green Pantry',name,variant,dept:'pantry',cat:'Signature Seasonings',img:'seasonings-labeled.jpg',pack:'jar',c1:'#00674B',c2:'#E0F391',
 short,story,tagline:line,pairs,ingredients:'The full ingredient list will be published from the final approved label.',usage:'Perfect for '+pairs+'.',diet:'Vegan and allergen suitability will be listed once the final recipe is verified.',
 qty:'Net weight to be confirmed.',packaging:TBC,status:'concept',example:false,sub:true,opts:'season',
 std:{body:'Flavor first, for plant-forward cooking.',home:'One jar for everyday meals.',earth:'Packaging still being chosen.'},concerns:'Final recipe, label, allergens, net weight, shelf life and price.',src:'Website Completion Directive 12-16'});
PRODUCTS.unshift(
 SEASON('taco-bout-flava','Taco Bout Flava','Signature Smoky Southwestern Seasoning','Bold Southwestern flavor with a touch of Southern soul.',
  'A savory, smoky seasoning blend that brings satisfying depth to plant-forward cooking.','Big flava. Endless possibilities.','tacos, mushrooms, jackfruit, beans, meat alternatives, roasted vegetables and grain bowls'),
 SEASON('godis-garden','Godis Garden','Signature Herbal Seasoning','A robust, garden-inspired blend of aromatic herbs and spices.',
  'Brings earthy, vibrant flavor to everyday meals.','Bring the garden to your table.','vegetables, soups, grains, potatoes, plant-based proteins and roasted dishes'),
 SEASON('jerkalicious','Jerkalicious','Signature Caribbean-Inspired Jerk Seasoning','Bold, aromatic, Caribbean-inspired flavor for everyday cooking.',
  'Designed to elevate everyday cooking.','A little island inspiration. A whole lot of flava.','mushrooms, jackfruit, meat alternatives, vegetables and pan-seared lion\'s mane mushrooms')
);
const RESET=(n)=>r({id:'reset-'+n,brand:'Mama Green Kitchen',name:n+'-Day Juice Reset',variant:'The Mama Green Reset · '+n+' day'+(n>1?'s':''),dept:'reset',cat:'Juice Resets',img:'juice-reset-labeled.jpg',alt:'hf-hero-mother-daughter.jpg',pack:'bottle',c1:'#65B72E',c2:'#E12B36',
 short:['','A single day to pause and enjoy fresh, cold-pressed juices.','Two days of fresh, cold-pressed juices, made in small batches.','Three days of cold-pressed juices for a fuller reset of your routine.'][n],
 story:'Handcrafted in small batches by Mama Green Kitchen in Atlanta, with no added sugar. A reset is a pause in your routine, not a treatment. Enjoy it alongside water, rest and the foods that work for you.',
 program:{'Juice varieties':TBC,'Bottles per day':TBC,'Daily schedule':TBC,'Preparation':TBC,'Storage':'Keep refrigerated. Full storage guidance will be printed on each bottle.','Price':'Set at launch','Ordering lead time':TBC,'Pickup or delivery area':TBC},
 ingredients:'Each juice will list its full ingredients on the label and on this page before ordering opens.',usage:'Follow the daily schedule provided with your reset.',
 diet:'Plant-based juices. Allergen information will be listed per juice.',health:'Juice resets are not for everyone. If you are pregnant or nursing, on medication, managing diabetes, kidney disease or another health condition, or under 18, talk with your doctor first. A juice reset is not intended to diagnose, treat, cure or prevent any disease.',
 status:'concept',example:false,sub:false,opts:'reset',availability:'Ordering opens soon',
 std:{body:'Cold-pressed, no added sugar.',home:'Delivered or picked up, ready to enjoy.',earth:'Bottle return program under consideration.'},concerns:'Juices, bottle count, schedule, price, lead time and service area.',related:['reset-1','reset-2','reset-3'],src:'Website Completion Directive 12-16'});
const TOTE=(n,stmt)=>r({id:'tote-'+n,brand:'Mama Green Lifestyle',name:'Mama Green Tote · '+stmt.replace(/\.$/,''),variant:'Design 0'+n+' · organic cotton canvas (pending supplier confirmation)',dept:'lifestyle',cat:'Totes',img:'tote-'+n+'.jpg',pack:'cloth',c1:'#FBF6E9',c2:'#00674B',
 short:'A reusable canvas tote with the Mama Green Wellness logo and one statement: '+stmt,story:'Carry your greens, your books and your message. Design mockup shown; final print colors, size and fabric will be confirmed with the supplier.',
 ingredients:'Organic cotton canvas (claim to be confirmed with the supplier before publication).',qty:'Size to be confirmed.',packaging:TBC,dims:'To be confirmed.',
 status:'concept',example:false,sub:false,opts:'tote',std:{body:'',home:'A sturdy everyday carry.',earth:'Reusable; replaces single-use bags.'},concerns:'Supplier, organic certification, size, print method and price.',related:['tote-1','tote-2','tote-3'],src:'Website Completion Directive 12-16'});
PRODUCTS.push(RESET(1),RESET(2),RESET(3),TOTE(1,'DID YOU EAT YOUR GREENS TODAY?'),TOTE(2,'I CHOOSE WEALTH AND WELLNESS.'),TOTE(3,'GO GREEN. MAMA GREEN WELLNESS.'));
PRODUCTS.forEach(p=>byId[p.id]=p);
const OPT_GROUPS={season:['taco-bout-flava','godis-garden','jerkalicious'],reset:['reset-1','reset-2','reset-3'],tote:['tote-1','tote-2','tote-3']};
const OPT_LABEL={season:'Blend',reset:'Duration',tote:'Design'};
const OPT_SHORT={'taco-bout-flava':'Taco Bout Flava','godis-garden':'Godis Garden','jerkalicious':'Jerkalicious','reset-1':'1 Day','reset-2':'2 Days','reset-3':'3 Days','tote-1':'Eat Your Greens','tote-2':'Wealth & Wellness','tote-3':'Go Green'};

/* ---- Coming soon to the Pantry ---- */
const COMING={h:'Something good is growing.',p:'Look forward to our signature sauces and specialty batters, coming soon to the Mama Green Pantry.'};

/* ---- The House of Mama Green ---- */
const HOUSE=[['body','BODY','Nourishment, food, personal care and conscious wellness practices.','#/shop/pantry','seasonings-labeled.jpg'],
 ['home','HOME','Thoughtfully selected household products and everyday living essentials.','#/shop/household','hf-generations.jpg'],
 ['earth','EARTH','Environmental responsibility, sustainability and conscious consumption.','#/gogreen','tote-3.jpg']];

/* ---- Mama Green Kitchen services (consultation-based) ---- */
const SERVICES=[
 {id:'meal-prep',n:'Personalized Meal Prep',img:'hf-meal-prep.jpg',k:'For individuals, families and busy founders',
  d:'Plant-forward meals planned around your week, your household and your preferences, prepared fresh by Mama Green Kitchen. We start with a conversation about what you love to eat, what you need and how many meals make sense.',
  li:['Menus built around your dietary preferences','Individual or family portions','Weekly rhythm that fits your schedule']},
 {id:'catering',n:'Private Catering',img:'hf-catering.jpg',k:'For gatherings, celebrations and teams',
  d:'Flavorful, plant-forward spreads for the moments that bring people together. Share your date, your guests and your vision, and we will build a menu with you.',
  li:['Intimate dinners and family celebrations','Corporate lunches and community events','Menus shaped around your guests']}
];

/* ---- Mama Green Approved: proposed framework (internal draft) ---- */
const APPROVED_CRITERIA=[
 ['Ingredient transparency','Every ingredient is disclosed by its common name, including what is inside "fragrance" where the law allows it to be hidden.'],
 ['Evidence-based ingredient safety','Restrictions follow credible evidence from regulators and peer-reviewed research, judged for the product category and how it is used.'],
 ['Product quality','It works as promised, is made consistently, and holds up in a real home.'],
 ['Responsible sourcing','We know where key ingredients come from, and how the people who grow and make them are treated.'],
 ['Environmental impact','Formulas and materials that respect water, soil and air across the product\'s life.'],
 ['Packaging and waste','Less packaging, more recyclable, refillable or reusable materials, and honest disposal instructions.'],
 ['Honest marketing','No disease claims, no fear-based selling, and no certifications we cannot see the certificate for.'],
 ['Manufacturing practices','Made under recognized good manufacturing practices with batch records and quality testing.'],
 ['Customer well-being','Clear directions, allergen and safety information, and a company that answers its customers.']];
const EXCLUSIONS=[
 ['Formaldehyde and formaldehyde-releasing preservatives (e.g. DMDM hydantoin, quaternium-15)','Body, Home','Formaldehyde is classified as a known human carcinogen by IARC and is a common skin sensitizer.'],
 ['Certain phthalates (e.g. DBP, DEHP)','Body, Home','Restricted in cosmetics in the EU due to reproductive-toxicity concerns; often hidden in fragrance.'],
 ['Long-chain parabens (e.g. propyl-, butylparaben) in leave-on products','Body','Several parabens are restricted or banned in EU cosmetics; endocrine activity is under review.'],
 ['Triclosan and triclocarban','Body, Home','The FDA removed them from consumer antiseptic washes in 2016 for lack of demonstrated benefit and safety data.'],
 ['Intentionally added PFAS','Home, Kitchen','Extremely persistent chemicals; several U.S. states now restrict them in consumer products.'],
 ['Bisphenol A (BPA) in food-contact materials','Kitchen','Restricted in food-contact materials by the EU; safer alternatives are widely available.'],
 ['Plastic microbeads in rinse-off products','Body','Banned in U.S. rinse-off cosmetics under the Microbead-Free Waters Act of 2015.'],
 ['Partially hydrogenated oils','Pantry','The FDA determined they are no longer generally recognized as safe (2015).'],
 ['FD&C Red No. 3','Pantry','The FDA revoked its authorization for use in food in 2025.'],
 ['Undisclosed "fragrance" or "parfum"','Body, Home','We ask brands to disclose fragrance components or allergens so customers can make informed choices.']];

/* ---- Mama Said: editorial voice ---- */
const SAID_CATS=['Seeds for Thought','From Mama\'s Kitchen','Whole Living','Back to Our Roots','Generational Wellness','Greener Homes','Mama\'s Picks'];
const SAID=[
 {cat:'From Mama\'s Kitchen',t:'Oyster mushroom tacos, the Mama Green way',img:'seasonings-labeled.jpg',b:'Brown mushrooms in small batches so they sear instead of steam, then season with love. A starting point for taco night, coming soon with Taco Bout Flava.',ask:'How do I make oyster mushroom tacos?'},
 {cat:'Whole Living',t:'What a juice reset is, and what it isn\'t',img:'juice-reset-labeled.jpg',b:'A reset is a pause in your routine and a chance to enjoy more fruits and vegetables. It is not a treatment, and it is not for everyone. Here\'s how to decide if it fits you.',ask:'Is a juice reset right for me?'},
 {cat:'Generational Wellness',t:'Honor the roots. Elevate the route.',img:'hf-generations.jpg',b:'Some habits we inherit, some we choose. Every generation gets to keep the love and upgrade the routine.',ask:'Tell me Mama Green\'s story.'},
 {cat:'Greener Homes',t:'Read two labels side by side',img:'handwash.jpg',b:'Circle the surfaces each product lists, then compare. Small, informed choices add up in a household.',ask:'How do I read a cleaning label?'},
 {cat:'Back to Our Roots',t:'A pitcher of hibiscus for the week',img:'hibiscus-glass.jpg',b:'Brew it strong, pour it over ice, add a sprig of mint. A ruby-red ritual with deep roots across Africa and the Caribbean.',ask:'How do I make hibiscus tea?'},
 {cat:'Seeds for Thought',t:'Love is a daily necessity',img:'hf-hero-mother-daughter.jpg',b:'Founder reflections from Empress Satis are being recorded now. This space will hold her words, in her voice.',ask:'',soon:true}
];

/* ---- Go Green: small actions ---- */
const GOGREEN=[['Eat a few more plants','Add one more vegetable, fruit or herb to a meal you already love.','hf-meal-prep.jpg'],
 ['Read the label','Look at what goes on your body and into your home before it goes in the cart.','handwash.jpg'],
 ['Carry it with you','A reusable tote, bottle and container replace a lot of single-use plastic.','tote-1.jpg'],
 ['Waste less food','Plan the week, cook once and eat twice, and compost what you can.','hf-catering.jpg'],
 ['Share the table','Cook with the people you love. Wellness grows faster together.','hf-generations.jpg']];

/* ---- Policies ----
   Each entry is a paragraph, or [heading, paragraph]. The shipping and returns terms are promises to shoppers:
   api/checkout.mjs repeats the short version above the pay button, so change both together. */
const POLICIES=[
 ['privacy','Privacy Policy',['We collect the information you choose to share with us: your name, email, phone, business details and answers to the Wellness Check or forms on this site.','We use it to respond to you, send the results and updates you asked for, offer a follow-up call, and improve our services. We do not sell your personal information.','Ask Mama conversations are processed by our AI provider to answer you and are stored so our team can improve answers and follow up when you ask us to.','You can ask us to see, correct or delete your information, and you can unsubscribe from emails or reply STOP to texts at any time.','Draft for legal review. The business contact for privacy requests will be added once confirmed.']],
 ['shipping','Shipping Policy',[
  'Your box should arrive right and on time. Care Is the Standard, and that includes the ride to your door.',
  ['Where we ship and what it costs','We ship Wellness Care Packages to addresses in the United States. Standard shipping is included in the price. Sales tax is added at checkout, based on where the box is going.'],
  ['When it leaves us','We pack and ship within 5 business days of your order, Monday through Friday, not counting holidays. When it ships, we send tracking to the email you gave at checkout. Most boxes arrive 3 to 7 business days after that. The delivery time is the carrier\'s estimate, not a guarantee.'],
  ['If we\'re running behind','We\'ll tell you before the ship date passes and give you a new one. You can wait, or cancel for a full refund. We won\'t keep your money while you wonder.'],
  ['If something runs out','We\'ll ask before we swap. If an item in your box isn\'t available, we\'ll offer you a replacement of equal or greater value, a refund for that item, or a full refund if you\'d rather cancel.'],
  ['Check the address twice','We ship to the address you enter. If you spot a mistake, contact us right away and we\'ll fix it if the box hasn\'t left. If a box comes back to us because the address was wrong or nobody accepted it, we\'ll send it again once you pay the new shipping cost, or refund it minus what shipping cost us.'],
  ['Lost or missing boxes','If tracking hasn\'t moved in 7 days, or it says delivered and you don\'t have it, look around, ask your neighbors, and then contact us within 14 days of the last tracking update. We\'ll take it up with the carrier. If the box is lost on the way to you, we\'ll replace it or refund you. If the carrier shows it was delivered to the address you gave us, we\'ll help you file a claim and review what happened with you.'],
  ['Sending a gift','Put their address in the shipping section and add a gift note at checkout. Tracking goes to you, so the surprise stays yours to keep.'],
  ['Juice and fresh meals','Mama Green Kitchen juice resets and meal prep don\'t ship with Care Packages. They\'re arranged directly with you, and pickup or delivery is confirmed in writing.']]],
 ['returns','Returns & Refunds',[
  'Open the box with joy, like Mama would. If we got something wrong, we fix it. If you changed your mind, here\'s how that works.',
  ['If it arrives damaged, wrong or missing something','Tell us within 7 days of delivery, with your order email and a photo of the item and the box. You choose: a replacement or a refund for that item. If we ask for it back, we pay the shipping.'],
  ['If you change your mind before it ships','Contact us and we\'ll cancel it for a full refund. Once it\'s on the way, the return steps below apply.'],
  ['If you change your mind after it arrives','You have 30 days from delivery to ask for a return. Send back the whole box with every item unused and still sealed. Opening the outer box to look inside is fine. We\'ll refund what you paid for the box, including sales tax. You cover return shipping unless the mistake was ours.'],
  ['What we can\'t take back','For everyone\'s health and safety, we can\'t take back food, body care or cleaning products once their seal is broken. We also can\'t take back items that are used, washed or damaged after delivery. Care Packages are priced as a set, so we don\'t refund single items you didn\'t want. None of this applies when the item came to you damaged, wrong or unsafe.'],
  ['How to start a return','Contact us before you send anything, and we\'ll reply with the return address and next steps. Please don\'t mail a box back without hearing from us first, because we may not be able to match it to your order. Keep your tracking number until your refund arrives.'],
  ['When you get your money','We check returns when they arrive. Once a cancellation or return is approved, we send the refund within 7 business days to the way you paid. We don\'t swap it for store credit. Your bank may take a few more days to show it.'],
  ['If it was a gift','The person who received it can report a problem or ask for a replacement. Refunds go back to the person who paid.'],
  ['Read the label first','Care Packages can include food, body care and household products. Check every label for ingredients, allergens and directions before you use anything. If something seems unsafe or gives you a reaction, stop using it, get medical help if you need it, and tell us.'],
  ['Fair is fair','We may turn down a return that doesn\'t match what we sent, or refuse orders where we see fraud or repeated abuse of this policy. If something\'s off, come to us first and give us the chance to fix it.'],
  ['Juice and fresh meals','Fresh juice and prepared food can\'t be returned. If yours isn\'t right, tell us the day you receive it and we\'ll replace it or refund it.'],
  'The policy posted on the day you order is the one that covers your order. Nothing here takes away rights the law gives you.']],
 ['services','Service Terms',['Personalized meal prep and private catering are booked by consultation. A quote, menu, deposit and cancellation terms will be confirmed in writing for each booking.','Please share all allergies and dietary needs during your consultation. Our kitchen may handle common allergens.','Draft for review.']],
 ['wellness','Wellness Disclaimer',['Content on this site, including the Wellness Check and Ask Mama, is for general education and inspiration. It is not medical advice and does not diagnose, treat, cure or prevent any disease.','Talk with your doctor or a registered dietitian before changing your diet, starting a juice reset, or if you are pregnant, nursing, on medication or managing a health condition.','If you are in crisis, call or text 988 (Suicide and Crisis Lifeline, U.S.).']]];

/* ---- Factor Herbals: Mama Green Grow founding campaign 001 ---- */
const FH={logo:'fh-mark.png',logoLight:'fh-mark-light.png',
 slogan:'Find your factor. Make yourself a factor.',
 stages:[['Establish','Days 01–30','Discover your goals and establish intentional routines.'],['Build','Days 31–60','Develop consistency through education, encouragement and everyday decisions.'],['Reinvent','Days 61–90','Reflect on your progress and strengthen the habits that support your lifestyle.'],['Maintain','Beyond Day 90','Continue building a lifestyle that reflects your personal priorities.']],
 products:[['OhSh*t','Digestive wellness'],['Mason Moss','Botanical nutrition'],['Clarity Cleanse Tea','Tea and wellness rituals'],['Detox, Who Dis?','Botanical supplementation']],
 timeline:[['The Foundation','Brand DNA and philosophy.','now'],['The Identity','Creative direction and visual transformation.','now'],['The Experience','Products, personalization and customer journey.','next'],['The Preparation','Quality review and market readiness.','next'],['The Premiere','Official launch, subject to readiness and approval.','next']],
 interests:['Factor Herbals launch','The 90-Day Factor','Wellness education','Brand collaborations','Mama Green Grow opportunities'],
 dna:[['Category','Transformative Lifestyle Wellness'],['Purpose','To empower people to become active participants in their own wellness transformation.'],['Mission','Spark healthy conversations that inspire healthier lives.'],['Philosophy','Wellness begins with accountability.'],['Promise','We care about your transformation, not just your transaction.'],['Personality','The Coach. The Mentor. The Disruptor.'],['Values','Accountability, integrity, simplicity, quality, courage and evolution.']],
 /* The Making of Factor Herbals: add a story object here to publish it; no redesign needed */
 stories:[{k:'Founder interview',t:'Meet the man behind the factor',d:'A conversation with the founder about why he started.',soon:true},
  {k:'Behind the design',t:'Adding the plus',d:'How the F, the H, the plus sign and the leaf became one symbol.',soon:false,img:'fh-mark.png'},
  {k:'Ingredient education',t:'Quality you can trace',d:'How ingredients will be sourced and reviewed.',soon:true},
  {k:'Packaging',t:'Designing the product house',d:'Early packaging explorations.',soon:true}]};
PROVIDERS[0].type='Plant-based kitchen · juice resets · meal prep · catering';
PROVIDERS[0].services=[
 {n:'Juice resets',d:'One, two and three-day Mama Green Resets built from cold-pressed juices. Details and pricing to be announced.',ico:'drinks'},
 {n:'Personalized meal prep',d:'Plant-forward meals planned around your week and your household. By consultation.',ico:'kitchen'},
 {n:'Private catering',d:'Flavorful spreads for gatherings, celebrations and teams. By consultation.',ico:'partner'}];
