import React, { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import 'bootstrap/dist/css/bootstrap.min.css';
import { priceBrackets, categories, demographics, labelMap } from './constants';

interface Metrics {
  percent: string;
  categoryCounts: { name: string; y: number }[];
  profitDist: { name: string; y: number }[];
  trendDist: { name: string; y: number }[];
  totalUnits: number;
}

export type { Metrics };

const App: React.FC = () => {
  const [filters, setFilters] = useState({
    priceBracket: [] as string[],
    demographic: [] as string[],
    category: null as string | null
  });
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:5000/api/metrics', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setMetrics(data.metrics);
        setLoading(false);
        setHasLoaded(true);
      })
      .catch(err => {
        setError('Failed to load data: ' + err.message);
        setLoading(false);
      });
  }, [filters]);

  const clearFilter = (type: keyof typeof filters, value?: string) => {
    if (type === 'category') {
      setFilters(prev => ({ ...prev, category: null }));
    } else if (value) {
      setFilters(prev => ({
        ...prev,
        [type]: (prev[type] as string[]).filter(x => x !== value)
      }));
    } else {
      setFilters(prev => ({ ...prev, [type]: [] }));
    }
  };

  const chartOptions = (title: string, data: any[], type: string) => ({
    chart: { type, height: 300 },
    title: { text: title },
    xAxis: { type: 'category' },
    yAxis: { title: { text: 'Count' } },
    series: [{ name: 'Count', data }],
    credits: { enabled: false }
  });

  if (error) return <div className="container mt-4"><div className="alert alert-danger">{error}</div></div>;
  if (loading && !hasLoaded) return <div className="container mt-4"><div className="alert alert-info">Loading data...</div></div>;
  let loadIndicator = (loading && hasLoaded) ? (
    <div className="spinner-border" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  ) : null;

  return (
    // ... existing code ... (the JSX remains unchanged)
    <div className="container-fluid p-4 bg-light">
      <h2 className="mb-4 text-primary">Product Analytics Dashboard {loadIndicator}</h2>
      <div className="row">
        <div className="col-lg-3 mb-4">
          <div className="card shadow-sm h-100">
            <section className="card-body">
              <h4 className="h5 card-title text-secondary">Filters</h4>
              <div className="mb-3">
                <label htmlFor="price-bracket-filter" className="form-label fw-bold">Price Bracket</label>
                <select id="price-bracket-filter" multiple className="form-select" value={filters.priceBracket}
                  disabled={loading}
                  onChange={e => setFilters({
                    ...filters,
                    priceBracket: Array.from(e.target.selectedOptions, o => o.value)
                  })}>
                  {priceBrackets.map(p => <option key={p} value={p}>{labelMap.priceBrackets[p]}</option>)}
                </select>
              </div>
              
              <div className="mb-3">
                <label htmlFor="demographic-filter" className="form-label fw-bold">Demographic</label>
                <select id="demographic-filter" multiple className="form-select" value={filters.demographic}
                  disabled={loading}
                  onChange={e => setFilters({
                    ...filters,
                    demographic: Array.from(e.target.selectedOptions, o => o.value)
                  })}>
                  {demographics.map(d => <option key={d} value={d}>{labelMap.demographics[d]}</option>)}
                </select>
              </div>
              
              <div className="mb-3">
                <label htmlFor="category-filter" className="form-label fw-bold">Category</label>
                <select id="category-filter" className="form-select" value={filters.category || ''}
                  disabled={loading}
                  onChange={e => setFilters({
                    ...filters,
                    category: e.target.value || null
                  })}>
                  <option value="">All Categories</option>
                  {categories.map(c => <option key={c} value={c}>{labelMap.categories[c]}</option>)}
                </select>
              </div>
              
              <button className="btn btn-outline-primary w-100" onClick={() => setFilters({
                priceBracket: [],
                demographic: [],
                category: null
              })}>Clear All Filters
              </button>
            </section>
          </div>
        </div>
        
        <div className="col-lg-9">
          <section>
            <h4 className="visually-hidden">Applied Filters</h4>
            <div className={Object.keys(filters).length > 0 && "mb-4" || ''}>
              {filters.priceBracket.map(p => (
                <span key={p} className="badge bg-primary me-2 mb-2">
                  Price: {labelMap.priceBrackets[p]} 
                  <button 
                    onClick={() => clearFilter('priceBracket', p)}
                    title="Clear filter"
                    className="btn-close btn-close-white btn-sm ms-1" />
                </span>
              ))}
              {filters.demographic.map(d => (
                <span key={d} className="badge bg-primary me-2 mb-2">
                  Demographic: {labelMap.demographics[d]} 
                  <button 
                    onClick={() => clearFilter('demographic', d)}
                    title="Clear filter"
                    className="btn-close btn-close-white btn-sm ms-1" />
                </span>
              ))}
              {filters.category && (
                <span className="badge bg-primary me-2 mb-2">
                  Category: {labelMap.categories[filters.category]} 
                  <button 
                    onClick={() => clearFilter('category')}
                    title="Clear filter"
                    className="btn-close btn-close-white btn-sm ms-1" />
                </span>
              )}
            </div>
          </section>
          
          <section>
            <h4 className="visually-hidden">Metrics</h4>
            <div className="row">
              <div className="col-md-4 mb-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h5 className="card-title text-secondary">Filtered Items</h5>
                    <div className="h2 text-primary">{metrics?.percent}%</div>
                    <p className="card-text">Of Total Items</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h5 className="card-title text-secondary">Total Units Sold</h5>
                    <div className="h2 text-primary">{metrics?.totalUnits.toLocaleString()}</div>
                    <p className="card-text">In Filtered Set</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <HighchartsReact highcharts={Highcharts}
                      options={chartOptions('Category Distribution', metrics?.categoryCounts || [], 'bar')} />
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <HighchartsReact highcharts={Highcharts}
                      options={chartOptions('Profitability Distribution', metrics?.profitDist || [], 'bar')} />
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <HighchartsReact highcharts={Highcharts}
                      options={chartOptions('Monthly Trends', metrics?.trendDist || [], 'bar')} />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default App;