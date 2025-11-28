import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { ThirdwebProvider } from 'thirdweb/react';
import { ConnectTest } from './ConnectTest';
import { wagmiConfig } from './config';

const queryClient = new QueryClient();

export default function App() {
  return (
    <ThirdwebProvider>
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider client={queryClient}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            padding: '20px'
          }}>
            <h1>Bera Connect Modal Test</h1>
            <p style={{ marginBottom: '20px', color: '#666' }}>
              Testing showAllWallets behavior without manually setting wallets
            </p>
            <ConnectTest />
          </div>
        </QueryClientProvider>
      </WagmiProvider>
    </ThirdwebProvider>
  );
}
