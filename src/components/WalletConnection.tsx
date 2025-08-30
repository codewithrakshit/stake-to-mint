import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useWallet } from '@/hooks/useWallet';
import { Wallet, LogOut } from 'lucide-react';

export function WalletConnection() {
  const { address, isConnected, connectWallet, disconnectWallet } = useWallet();

  if (isConnected && address) {
    return (
      <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="font-mono text-sm">
              {address.slice(0, 6)}...{address.slice(-4)}
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={disconnectWallet}
            className="border-destructive/20 hover:bg-destructive/10"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
        <Button
          onClick={connectWallet}
          variant="flow"
          className="transition-all duration-300"
        >
      <Wallet className="w-4 h-4 mr-2" />
      Connect Wallet
    </Button>
  );
}