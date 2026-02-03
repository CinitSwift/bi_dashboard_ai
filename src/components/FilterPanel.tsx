import React from 'react';
import { Filters } from '../types';
import Filter from './Filter';

interface FilterPanelProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  loading: boolean;
  priceBrackets: string[];
  demographics: string[];
  categories: string[];
  labelMap: {
    priceBracket: string;
    demographic: string;
    category: string;
    priceBrackets: Record<string, string>;
    demographics: Record<string, string>;
    categories: Record<string, string>;
  };
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  setFilters,
  loading,
  priceBrackets,
  demographics,
  categories,
  labelMap
}) => {
  return (
    <div className="col-lg-3 mb-4">
      <div className="card shadow-sm h-100">
        <section className="card-body">
          <h4 className="h5 card-title text-secondary">Filters</h4>
          
          <Filter
            id="price-bracket-filter"
            label={labelMap.priceBracket}
            value={filters.priceBracket || []}
            options={priceBrackets}
            onChange={(value) => setFilters(prev => ({
              ...prev,
              priceBracket: value as string[]
            }))}
            disabled={loading}
            multiple={true}
            labelMap={labelMap.priceBrackets}
          />
          
          <Filter
            id="demographic-filter"
            label={labelMap.demographic}
            value={filters.demographic || []}
            options={demographics}
            onChange={(value) => setFilters(prev => ({
              ...prev,
              demographic: value as string[]
            }))}
            disabled={loading}
            multiple={true}
            labelMap={labelMap.demographics}
          />
          
          <Filter
            id="category-filter"
            label={labelMap.category}
            value={filters.category || null}
            options={categories}
            onChange={(value) => setFilters(prev => ({
              ...prev,
              category: value as string | null
            }))}
            disabled={loading}
            multiple={false}
            labelMap={labelMap.categories}
            defaultOptionLabel="All Categories"
          />
          
          <button 
            className="btn btn-outline-primary w-100" 
            onClick={() => setFilters({
              priceBracket: [],
              demographic: [],
              category: null
            })}
          >
            Clear All Filters
          </button>
        </section>
      </div>
    </div>
  );
};

export default FilterPanel;
