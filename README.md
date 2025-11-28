# Bera Reproduce - showAllWallets Test

Minimal reproduction case for testing `showAllWallets` behavior without manually setting wallets array.

## Package Versions

- `thirdweb`: 5.113.0
- `@thirdweb-dev/wagmi-adapter`: 0.2.190
- `wagmi`: ^2.12.29

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add your thirdweb client ID to `.env`:
```bash
echo "VITE_THIRDWEB_CLIENT_ID=your-client-id-here" > .env
```

3. Run the dev server:
```bash
npm run dev
```

## What This Tests

This app reproduces the customer's connection flow from BeraWagmi.tsx:

1. **Uses `useConnectModal()`** from thirdweb/react
2. **Sets `showAllWallets: true`** in the modal options
3. **Does NOT manually set `wallets` array** (unlike customer who uses `getInstalledWallets()`)
4. **Syncs with wagmi** using `inAppWalletConnector`

## Expected Behavior

The connect modal should:
- Show default recommended wallets (MetaMask, Coinbase, etc.)
- Show an "All Wallets" button that displays 500+ wallets
- Allow users to connect with TokenPocket and other wallets

## Customer Issue

The customer reports that:
- They have `isEmbeddedWalletsEnabled: false` (no social login)
- They pass `wallets: []` to disable social login
- They have to manually call `getInstalledWallets()` and populate the wallets array
- Without calling `getInstalledWallets()`, the modal shows nothing or doesn't work properly
- They want `showAllWallets: true` to work with `wallets: []` without manual wallet detection

## Current Test

We're testing with:
- `wallets: []` - Disables social login, no manual wallet detection
- `showAllWallets: true` - Should show external wallets automatically
- Expected: "All Wallets" button appears and shows 500+ wallets including TokenPocket
- Actual: Need to verify if it works without `getInstalledWallets()`

## Files

- `src/ConnectTest.tsx` - Main test component mimicking customer's flow
- `src/config.ts` - Wagmi + Thirdweb configuration
- `src/App.tsx` - Root app component with providers
