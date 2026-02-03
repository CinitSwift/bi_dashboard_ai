import express from 'express';
import { promises as fsPromise } from 'fs';
import path from 'path';
import cors from 'cors';
import Papa from 'papaparse';
import calculateMetrics from './util/calculateMetrics';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());


interface Filters {
  priceBracket?: string[];
  demographic?: string[];
  category?: string | null;
}

interface ProductItem {
  category: string;
  demographic: string;
  priceBracket: string;
  profitabilityScore: number;
  trendThisMonth: number;
  unitsSold: number;
}

// for testing
export type {ProductItem, Filters};

const loadData = (): Promise<ProductItem[]> => {
  const INT_FIELDS = ['profitabilityScore', 'trendThisMonth', 'unitsSold'];
  return new Promise((resolve, reject) => {
    fsPromise.readFile(path.join(__dirname, 'data.csv'), 'utf8')
    .then(fileData => {
      Papa.parse(fileData, {
        header: true,
        complete: (result) => resolve(result.data as ProductItem[]),
        error: reject,
        transform: (value, field) => {
          if (typeof field === 'string' && INT_FIELDS.includes(field)) {
            return parseInt(value);
          }
          return value;
        }
      });
    })
    .catch(reject);
  });
};

// Cache the data
let dataCache: ProductItem[] | null = null;
loadData().then(data => {
  dataCache = data;
  console.log('Data loaded successfully');
}).catch(err => {
  console.error('Failed to load data:', err);
});

// API endpoint to get filtered metrics
app.post('/api/metrics', (req, res) => {
  if (!dataCache) {
    return res.status(500).json({ error: 'Data not loaded' });
  }

  const filters: Filters = req.body;

  const metrics = calculateMetrics(filters, dataCache);
  res.json({ metrics });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});