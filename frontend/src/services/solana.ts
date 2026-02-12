// Solana blockchain interaction service
import { Connection, PublicKey, Transaction, SystemProgram } from '@solana/web3.js'
import { WalletContextState } from '@solana/wallet-adapter-react'
import type { MintingResponse } from '../types'

const SOLANA_RPC_URL =
  import.meta.env.VITE_SOLANA_RPC_URL || 'https://api.devnet.solana.com'
const SOLANA_NETWORK = import.meta.env.VITE_SOLANA_NETWORK || 'devnet'
const PROGRAM_ID = import.meta.env.VITE_PROGRAM_ID

class SolanaService {
  private connection: Connection

  constructor() {
    this.connection = new Connection(SOLANA_RPC_URL, 'confirmed')
  }

  /**
   * Get SOL balance for a wallet
   */
  async getBalance(walletAddress: string): Promise<number> {
    try {
      const publicKey = new PublicKey(walletAddress)
      const balance = await this.connection.getBalance(publicKey)
      return balance / 1e9 // Convert lamports to SOL
    } catch (error) {
      console.error('Error getting balance:', error)
      throw error
    }
  }

  /**
   * Create a transaction for NFT minting
   * This would communicate with the backend to prepare the transaction
   */
  async createMintTransaction(
    wallet: WalletContextState,
    locationId: number,
    walletAddress: string
  ): Promise<Transaction> {
    if (!wallet.publicKey) {
      throw new Error('Wallet not connected')
    }

    try {
      // This would typically come from the backend
      // The backend would prepare the transaction with the smart contract call
      const transaction = new Transaction()

      // Add instruction to mint NFT (would be replaced with actual instruction)
      transaction.feePayer = wallet.publicKey

      const { blockhash } = await this.connection.getLatestBlockhash()
      transaction.recentBlockhash = blockhash

      return transaction
    } catch (error) {
      console.error('Error creating mint transaction:', error)
      throw error
    }
  }

  /**
   * Send and confirm a transaction
   */
  async sendTransaction(
    wallet: WalletContextState,
    transaction: Transaction
  ): Promise<string> {
    if (!wallet.sendTransaction) {
      throw new Error('Wallet does not support sending transactions')
    }

    try {
      const signature = await wallet.sendTransaction(transaction, this.connection)
      await this.connection.confirmTransaction(signature, 'confirmed')
      return signature
    } catch (error) {
      console.error('Error sending transaction:', error)
      throw error
    }
  }

  /**
   * Check if a user has already minted at a location
   */
  async checkUserMintStatus(
    walletAddress: string,
    locationId: number
  ): Promise<boolean> {
    // This would query the blockchain or backend to check if user has minted
    // at this location before
    try {
      // Implementation would depend on how data is stored
      return false // Placeholder
    } catch (error) {
      console.error('Error checking mint status:', error)
      return false
    }
  }

  /**
   * Get the network the user is connected to
   */
  getNetwork(): string {
    return SOLANA_NETWORK
  }

  /**
   * Get the program ID
   */
  getProgramId(): string {
    return PROGRAM_ID || ''
  }
}

export const solanaService = new SolanaService()
export default solanaService
