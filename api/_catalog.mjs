// The one place Care Package names and prices live. The page and the checkout both read from here,
// so a shopper can never be charged a different price from the one shown.
// tax_code txcd_99999999 = "General - Tangible Goods" (https://docs.stripe.com/tax/tax-codes).
// The packages mix food and non-food goods, so an accountant should confirm this code before launch.
export const TAX_CODE='txcd_99999999';
export const PACKAGES=[
  {id:'root',name:'Root Care Package',cents:15000,line:'Everyday essentials for one person or a small home.'},
  {id:'greens',name:'Greens Care Package',cents:30000,line:'A fuller set of household, body and pantry goods for the family.'},
  {id:'whole-home',name:'Whole Home Care Package',cents:50000,line:'Every room in the home, cared for.'}
];
export const byId=id=>PACKAGES.find(p=>p.id===id);
