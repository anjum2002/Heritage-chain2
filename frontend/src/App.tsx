
import { useMemo } from 'react'
import {
  ConnectionProvider,
  WalletProvider,
} from '@solana/wallet-adapter-react'
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { AppProvider } from './context/AppContext'
import Router from './Router'
import '@solana/wallet-adapter-react-ui/styles.css'
import './index.css'

const network = (import.meta.env.VITE_SOLANA_NETWORK ||
  'devnet') as WalletAdapterNetwork
const endpoint = import.meta.env.VITE_SOLANA_RPC_URL || 'https://api.devnet.solana.com'

function App(): JSX.Element {
  // Use empty array - wallets will auto-detect via Wallet Standard
  const wallets = useMemo(() => [], [])

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect={false}>
        <WalletModalProvider>
          <AppProvider>
            <Router />
          </AppProvider>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}

export default App
