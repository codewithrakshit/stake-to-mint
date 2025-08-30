import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useWallet } from '@/hooks/useWallet';
import { ethers } from 'ethers';
import { toast } from '@/hooks/use-toast';
import { Sparkles, Image, Lock } from 'lucide-react';

interface NFTMintCardProps {
  nftContract: string;
  stakingContract: string;
  isWhitelisted: boolean;
}

export function NFTMintCard({ nftContract, stakingContract, isWhitelisted }: NFTMintCardProps) {
  const { signer, isConnected } = useWallet();
  const [tokenURI, setTokenURI] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const NFT_ABI = [
    "function mintNFT(string memory tokenURI) public",
    "function tokenCounter() external view returns (uint256)"
  ];

  const handleMint = async () => {
    if (!signer || !tokenURI) return;

    try {
      setIsLoading(true);
      const contract = new ethers.Contract(nftContract, NFT_ABI, signer);
      const tx = await contract.mintNFT(tokenURI);
      
      await tx.wait();
      
      toast({
        title: "NFT Minted Successfully!",
        description: "Your exclusive NFT has been minted to your wallet",
      });
      
      setTokenURI('');
    } catch (error) {
      console.error('Minting failed:', error);
      toast({
        title: "Minting Failed",
        description: "Transaction failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isWhitelisted) {
    return (
      <Card className="bg-gradient-glass backdrop-blur-sm border-muted/20 shadow-card opacity-60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-muted-foreground" />
            Exclusive NFT Minting
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto bg-muted/20 rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Whitelist Required</h3>
              <p className="text-sm text-muted-foreground">
                Stake at least 1 FLOW to unlock exclusive NFT minting
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-glass backdrop-blur-sm border-primary/20 shadow-card shadow-glow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Mint Exclusive NFT
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-2 p-3 rounded-lg bg-success/10 border border-success/20">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-sm text-success-foreground">
            Whitelist Verified ✓
          </span>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tokenURI">NFT Metadata URI</Label>
          <Input
            id="tokenURI"
            type="url"
            placeholder="https://your-metadata-uri.json"
            value={tokenURI}
            onChange={(e) => setTokenURI(e.target.value)}
            className="font-mono"
          />
          <p className="text-xs text-muted-foreground">
            Provide a URI pointing to your NFT metadata (JSON format)
          </p>
        </div>

        <Button
          onClick={handleMint}
          disabled={!isConnected || !tokenURI || isLoading}
          className="w-full transition-all duration-300"
          variant="flow"
        >
          {isLoading ? (
            "Minting..."
          ) : (
            <>
              <Image className="w-4 h-4 mr-2" />
              Mint NFT
              <Sparkles className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>

        <div className="text-xs text-muted-foreground text-center">
          <p>
            This will mint an exclusive NFT to your connected wallet.
            <br />
            Gas fees apply for the transaction.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}