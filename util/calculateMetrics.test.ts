import calculateMetrics from './calculateMetrics';

const mockData = [
  {
    category: 'clothing',
    demographic: 'men',
    priceBracket: '0-5',
    profitabilityScore: -1,
    trendThisMonth: -1,
    unitsSold: 100
  },
  {
    category: 'clothing',
    demographic: 'women',
    priceBracket: '5-10',
    profitabilityScore: 0,
    trendThisMonth: 0,
    unitsSold: 200
  },
  {
    category: 'arts & crafts',
    demographic: 'children',
    priceBracket: '10-20',
    profitabilityScore: 1,
    trendThisMonth: 1,
    unitsSold: 150
  },
  {
    category: 'sporting goods',
    demographic: 'everyone',
    priceBracket: '20-35',
    profitabilityScore: 2,
    trendThisMonth: 0,
    unitsSold: 300
  },
  {
    category: 'toys and games',
    demographic: 'children',
    priceBracket: '35-50',
    profitabilityScore: 3,
    trendThisMonth: 1,
    unitsSold: 250
  }
];

describe('Metrics API', () => {

  test('should return correct metrics without filters', () => {
    const metrics = calculateMetrics({}, mockData)

    
    // Verify percent (100% since no filters)
    expect(metrics.percent).toBe('100.0');
    
    // Verify total units
    expect(metrics.totalUnits).toBe(1000);
    
    // Verify category counts
    expect(metrics.categoryCounts).toEqual([
      { name: 'Clothing', y: 2 },
      { name: 'Arts & Crafts', y: 1 },
      { name: 'Sporting Goods', y: 1 },
      { name: 'Toys And Games', y: 1 },
      { name: 'Automotive', y: 0 },
      { name: 'Lawn And Garden', y: 0 },
      { name: 'Grocery', y: 0 },
      { name: 'Home Goods', y: 0 },
      { name: 'Office', y: 0 }
    ]);
    
    // Verify profitability distribution
    expect(metrics.profitDist).toEqual([
      { name: 'Loss Leader', y: 1 },
      { name: 'Break Even', y: 1 },
      { name: 'Low Profit', y: 1 },
      { name: 'Moderate Profit', y: 1 },
      { name: 'High Profit', y: 1 }
    ]);
    
    // Verify trend distribution
    expect(metrics.trendDist).toEqual([
      { name: 'Down', y: 1 },
      { name: 'Stable', y: 2 },
      { name: 'Up', y: 2 }
    ]);
  });

  test('should return correct metrics with price bracket filter', () => {
    const metrics = calculateMetrics({ priceBracket: ['0-5', '5-10'] }, mockData)

    
    // 2 out of 5 items
    expect(metrics.percent).toBe('40.0');
    expect(metrics.totalUnits).toBe(300);
    
    // Only clothing items in 0-5 and 5-10 brackets
    expect(metrics.categoryCounts).toEqual([
      { name: 'Clothing', y: 2 },
      { name: 'Arts & Crafts', y: 0 },
      { name: 'Sporting Goods', y: 0 },
      { name: 'Toys And Games', y: 0 },
      { name: 'Automotive', y: 0 },
      { name: 'Lawn And Garden', y: 0 },
      { name: 'Grocery', y: 0 },
      { name: 'Home Goods', y: 0 },
      { name: 'Office', y: 0 }
    ]);
  });

  test('should return correct metrics with demographic filter', () => {
    const metrics = calculateMetrics({ demographic: ['children'] }, mockData)

    
    // 2 out of 5 items (arts & crafts and toys and games)
    expect(metrics.percent).toBe('40.0');
    expect(metrics.totalUnits).toBe(400);
    
    expect(metrics.categoryCounts).toEqual([
      { name: 'Clothing', y: 0 },
      { name: 'Arts & Crafts', y: 1 },
      { name: 'Sporting Goods', y: 0 },
      { name: 'Toys And Games', y: 1 },
      { name: 'Automotive', y: 0 },
      { name: 'Lawn And Garden', y: 0 },
      { name: 'Grocery', y: 0 },
      { name: 'Home Goods', y: 0 },
      { name: 'Office', y: 0 }
    ]);
  });

  test('should return correct metrics with category filter', () => {
    const metrics = calculateMetrics({ category: 'clothing' }, mockData)

    // 2 out of 5 items
    expect(metrics.percent).toBe('40.0');
    expect(metrics.totalUnits).toBe(300);
    
    expect(metrics.categoryCounts).toEqual([
      { name: 'Clothing', y: 2 },
      { name: 'Arts & Crafts', y: 0 },
      { name: 'Sporting Goods', y: 0 },
      { name: 'Toys And Games', y: 0 },
      { name: 'Automotive', y: 0 },
      { name: 'Lawn And Garden', y: 0 },
      { name: 'Grocery', y: 0 },
      { name: 'Home Goods', y: 0 },
      { name: 'Office', y: 0 }
    ]);
  });

  test('should return correct metrics with multiple filters', () => {
    const metrics = calculateMetrics({
        priceBracket: ['10-20'],
        demographic: ['children'],
        category: 'arts & crafts'
      }, mockData);

    // 1 out of 5 items
    expect(metrics.percent).toBe('20.0');
    expect(metrics.totalUnits).toBe(150);
    
    expect(metrics.categoryCounts).toEqual([
      { name: 'Clothing', y: 0 },
      { name: 'Arts & Crafts', y: 1 },
      { name: 'Sporting Goods', y: 0 },
      { name: 'Toys And Games', y: 0 },
      { name: 'Automotive', y: 0 },
      { name: 'Lawn And Garden', y: 0 },
      { name: 'Grocery', y: 0 },
      { name: 'Home Goods', y: 0 },
      { name: 'Office', y: 0 }
    ]);
    
    expect(metrics.profitDist).toEqual([
      { name: 'Loss Leader', y: 0 },
      { name: 'Break Even', y: 0 },
      { name: 'Low Profit', y: 1 },
      { name: 'Moderate Profit', y: 0 },
      { name: 'High Profit', y: 0 }
    ]);
    
    expect(metrics.trendDist).toEqual([
      { name: 'Down', y: 0 },
      { name: 'Stable', y: 0 },
      { name: 'Up', y: 1 }
    ]);
  });
  test('should return correct metrics when no data is left after filters', () => {
    const metrics = calculateMetrics({
        demographic: ['men'],
        category: 'arts & crafts'
      }, mockData);

    // 1 out of 5 items
    expect(metrics.percent).toBe('0.0');
    expect(metrics.totalUnits).toBe(0);
    
    expect(metrics.categoryCounts).toEqual([
      { name: 'Clothing', y: 0 },
      { name: 'Arts & Crafts', y: 0 },
      { name: 'Sporting Goods', y: 0 },
      { name: 'Toys And Games', y: 0 },
      { name: 'Automotive', y: 0 },
      { name: 'Lawn And Garden', y: 0 },
      { name: 'Grocery', y: 0 },
      { name: 'Home Goods', y: 0 },
      { name: 'Office', y: 0 }
    ]);
    
    expect(metrics.profitDist).toEqual([
      { name: 'Loss Leader', y: 0 },
      { name: 'Break Even', y: 0 },
      { name: 'Low Profit', y: 0 },
      { name: 'Moderate Profit', y: 0 },
      { name: 'High Profit', y: 0 }
    ]);
    
    expect(metrics.trendDist).toEqual([
      { name: 'Down', y: 0 },
      { name: 'Stable', y: 0 },
      { name: 'Up', y: 0 }
    ]);
  });
});