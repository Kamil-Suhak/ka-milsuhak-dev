import type {ProjectEntry} from '../projects';

const project: ProjectEntry = {
  slug: 'stock-volume-dynamics',
  order: 10,
  name: 'stock-volume-dynamics',
  tagline: 'Stock trading volume analysis and forecasting pipeline with Streamlit.',
  year: '2026',
  category: 'ML & Data',
  status: 'Open Source',
  stack: ['Python', 'pandas', 'scikit-learn', 'SQLite', 'Streamlit'],
  summary:
    'An end-to-end time-series pipeline for ingesting market volume history into SQLite, extracting statistical features, training scikit-learn forecasting models, and exploring regimes in Streamlit.',
  problem:
    'Trading volume exhibits sharp volatility clustering and intraday seasonality that simple moving averages miss when evaluating liquidity shifts.',
  architecture:
    'Separates SQLite market storage, pandas feature engineering, and scikit-learn time-series forecasting models from an interactive Streamlit exploration layer for inspecting predictions and residual error.',
  highlights: [
    'Structured SQLite storage paired with reproducible pandas feature transformations.',
    'Time-series volume forecasting models evaluated with scikit-learn validation splits.',
    'Interactive Streamlit dashboard for inspecting volume spikes and model forecasts.',
  ],
  repoUrl: 'https://github.com/Kamil-Suhak/stock-volume-dynamics',
};

export default project;
