import { createThirdwebClient, defineChain } from 'thirdweb';
import { createConfig, http } from 'wagmi';
import { inAppWalletConnector } from '@thirdweb-dev/wagmi-adapter';

// Create thirdweb client
export const thirdwebClient = createThirdwebClient({
  clientId: import.meta.env.VITE_THIRDWEB_CLIENT_ID || 'your-client-id-here',
});

// Define Berachain mainnet (matching customer's setup)
export const berachainMainnet = defineChain(80094);

// Create wagmi config WITH in-app wallet connector
// The connector is used as a bridge to sync thirdweb wallets (including external ones) with wagmi
// Customer uses this even with isEmbeddedWalletsEnabled: false
export const wagmiConfig = createConfig({
  chains: [berachainMainnet],
  connectors: [
    inAppWalletConnector({
      client: thirdwebClient,
    }),
  ],
  transports: {
    [berachainMainnet.id]: http(),
  },
});
