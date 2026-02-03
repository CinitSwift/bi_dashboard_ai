const priceBrackets = ["0-5", "5-10", "10-20", "20-35", "35-50", "50-100", "100-200", "200+"];
const categories = ["clothing", "arts & crafts", "sporting goods", "toys and games", "automotive", "lawn and garden", "grocery", "home goods", "office"];
const demographics = ["children", "men", "women", "teen", "everyone"];

// Human-readable labels
const labelMap = {
  categories: Object.fromEntries(categories.map(c => [c, c.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')])),
  demographics: Object.fromEntries(demographics.map(d => [d, d.charAt(0).toUpperCase() + d.slice(1)])),
  priceBrackets: Object.fromEntries(priceBrackets.map(p => [p, `$${p}`])),
  trends: { '-1': 'Down', '0': 'Stable', '1': 'Up' },
  profitability: { '-1': 'Loss Leader', '0': 'Break Even', '1': 'Low Profit', '2': 'Moderate Profit', '3': 'High Profit' }
};


export { priceBrackets, categories, demographics, labelMap };