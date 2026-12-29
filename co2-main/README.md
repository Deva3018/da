# Strike Replay

A GitHub Pages-ready CSV candle replay and paper-trading simulator.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
1. Create a GitHub repository and push this project to the `main` branch.
2. In repository **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.
3. The included `.github/workflows/deploy.yml` builds and deploys automatically on every push to `main`.
4. Your app will be available at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

The Vite base path is configured automatically for GitHub Actions. If deploying under a custom setup, adjust `base` in `vite.config.ts`.

## Features
- CSV OHLCV upload and candle replay controls
- Candlestick chart with timeframe selection and zoom/pan
- Paper Buy/Sell orders and open positions
- Editable starting balance, realized/unrealized P&L and equity deviation
- Optional take-profit and stop-loss levels
- Trade history and local browser persistence
- Responsive desktop and mobile layout

All trading is simulated locally in the browser. No broker connection or real orders are used. Browser storage is local to the device/browser; export your CSV separately for backup.
