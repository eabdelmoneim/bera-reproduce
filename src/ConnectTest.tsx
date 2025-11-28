import { useState } from 'react';
import { useAccount, useDisconnect, useConnect } from 'wagmi';
import { useConnectModal } from 'thirdweb/react';
import { thirdwebClient, berachainMainnet } from './config';
import type { ConnectionOptions } from '@thirdweb-dev/wagmi-adapter';

export function ConnectTest() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { connectors, connect: wagmiConnect } = useConnect();
  const { connect: twConnectModal } = useConnectModal();
  const [status, setStatus] = useState<string>('');

  const handleConnect = async () => {
    try {
      setStatus('Opening connect modal...');

      // This mimics the customer's BeraWagmi.tsx logic with isEmbeddedWalletsEnabled: false
      // Call thirdweb's connect modal with showAllWallets: true
      // Pass empty wallets array to disable social login (embedded wallets)
      // Customer uses getInstalledWallets() but we want to test WITHOUT doing that
      const wallet = await twConnectModal({
        client: thirdwebClient,
        chain: berachainMainnet,
        // Setting wallets to empty array disables social login
        // Should still show external wallets via showAllWallets
        wallets: [],
        showAllWallets: true,
        showThirdwebBranding: false,
      });

      setStatus('Wallet selected, syncing with wagmi...');

      // Now sync with wagmi connector (mimicking customer's syncConnectedWallet)
      const twConnector = connectors.find((c) => c.id === 'in-app-wallet');

      if (twConnector) {
        const options: ConnectionOptions = {
          withCapabilities: true,
          wallet,
        } as const;

        await wagmiConnect({
          connector: twConnector,
          chainId: berachainMainnet.id,
          ...options,
        });

        setStatus(`Connected successfully to ${wallet.id}!`);
      } else {
        setStatus('Error: in-app-wallet connector not found');
      }
    } catch (error) {
      setStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  if (isConnected) {
    return (
      <div style={{
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{ marginBottom: '10px' }}>
          Connected: <code>{address}</code>
        </p>
        <button
          onClick={() => disconnect()}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            borderRadius: '4px',
            border: '1px solid #ccc',
            background: '#fff'
          }}
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div style={{
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      textAlign: 'center'
    }}>
      <button
        onClick={handleConnect}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          cursor: 'pointer',
          borderRadius: '4px',
          border: 'none',
          background: '#0066ff',
          color: '#fff',
          fontWeight: '600'
        }}
      >
        Connect Wallet
      </button>
      {status && (
        <p style={{
          marginTop: '10px',
          fontSize: '14px',
          color: '#666'
        }}>
          {status}
        </p>
      )}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        background: '#f5f5f5',
        borderRadius: '4px',
        fontSize: '14px',
        textAlign: 'left'
      }}>
        <strong>Test scenario:</strong>
        <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
          <li>wallets: [] (disables social login)</li>
          <li>showAllWallets: true (should auto-detect external wallets)</li>
          <li>NOT calling getInstalledWallets() manually</li>
          <li>Expected: Shows "All Wallets" button with 500+ wallets</li>
          <li>Expected: TokenPocket and others accessible via "All Wallets"</li>
        </ul>
      </div>
    </div>
  );
}
