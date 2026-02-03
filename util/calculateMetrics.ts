import { Metrics } from '../src/App';
import { labelMap } from '../src/constants';
import { ProductItem, Filters } from '../server';

function calculateMetrics(filters: Filters, data: ProductItem[]): Metrics {
  const filtered = data.filter(item => {
    const priceMatch = !filters.priceBracket || !filters.priceBracket.length || filters.priceBracket.includes(item.priceBracket);
    const demoMatch = !filters.demographic || !filters.demographic.length || filters.demographic.includes(item.demographic);
    const catMatch = !filters.category || item.category === filters.category;
    return priceMatch && demoMatch && catMatch;
  });

  // Calculate metrics
  const categories = Object.keys(labelMap.categories);
  const percent = (filtered.length / data.length * 100).toFixed(1);
  const categoryCounts = categories.map(cat => ({
    name: labelMap.categories[cat as keyof typeof labelMap.categories],
    y: filtered.filter(item => item.category === cat).length
  }));
  const profitDist = [-1, 0, 1, 2, 3].map(score => ({
    name: labelMap.profitability[score.toString() as keyof typeof labelMap.profitability],
    y: filtered.filter(item => item.profitabilityScore === score).length
  }));
  const trendDist = [-1, 0, 1].map(trend => ({
    name: labelMap.trends[trend.toString() as keyof typeof labelMap.trends],
    y: filtered.filter(item => item.trendThisMonth === trend).length
  }));
  const totalUnits = filtered.reduce((sum, item) => sum + item.unitsSold, 0);

  const metrics: Metrics = { percent, categoryCounts, profitDist, trendDist, totalUnits };
  return metrics;
};
export default calculateMetrics;