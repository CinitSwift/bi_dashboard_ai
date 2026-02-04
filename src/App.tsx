import React, { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Filters } from './types';
import FilterPanel from './components/FilterPanel';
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
  const [filters, setFilters] = useState<Filters>({
    priceBracket: [],
    demographic: [],
    category: null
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
        [type]: ((prev[type] as string[]) || []).filter(x => x !== value)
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
        <FilterPanel
          filters={filters}
          setFilters={setFilters}
          loading={loading}
          priceBrackets={priceBrackets}
          demographics={demographics}
          categories={categories}
          labelMap={{
            ...labelMap,
            priceBracket: "Price Bracket",
            demographic: "Demographic",
            category: "Category"
          }}
        />
        
        <div className="col-lg-9">
          <section>
            <h4 className="visually-hidden">Applied Filters</h4>
            <div className={Object.keys(filters).length > 0 && "mb-4" || ''}>
              {(filters.priceBracket || []).map(p => (
                <span key={p} className="badge bg-primary me-2 mb-2">
                  Price: {labelMap.priceBrackets[p]} 
                  <button 
                    onClick={() => clearFilter('priceBracket', p)}
                    title="Clear filter"
                    className="btn-close btn-close-white btn-sm ms-1" />
                </span>
              ))}
              {(filters.demographic || []).map(d => (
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