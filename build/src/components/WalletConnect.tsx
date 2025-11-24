import { useWeb3 } from '../contexts/Web3Context';
import { Loader2, Wallet } from 'lucide-react';

export default function WalletConnect() {
  const { account, isConnected, isLoading, connectWallet, disconnectWallet } = useWeb3();

  if (isConnected && account) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-300">
          {account.slice(0, 6)}...{account.slice(-4)}
        </span>
        <button
          onClick={disconnectWallet}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-blue-500/30 transition-colors"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={connectWallet}
      disabled={isLoading}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-700 transition-colors flex items-center gap-2"
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Connecting...
        </>
      ) : (
        <>
          <Wallet className="w-4 h-4" />
          Connect Wallet
        </>
      )}
    </button>
  );
}
