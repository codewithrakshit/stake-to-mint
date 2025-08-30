import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { WalletConnection } from '@/components/WalletConnection';
import { StakingCard } from '@/components/StakingCard';
import { NFTMintCard } from '@/components/NFTMintCard';
import { useWallet } from '@/hooks/useWallet';
import { Rocket, Shield, Gem, Github, Twitter, ExternalLink } from 'lucide-react';
import heroImage from '@/assets/hero-bg.jpg';

const Index = () => {
  const { isConnected } = useWallet();
  const [stakingContract, setStakingContract] = useState('');
  const [nftContract, setNftContract] = useState('');
  const [flowTokenAddress, setFlowTokenAddress] = useState('');
  const [contractsSet, setContractsSet] = useState(false);
  const [isWhitelisted, setIsWhitelisted] = useState(false);

  const handleSetContracts = () => {
    if (stakingContract && nftContract && flowTokenAddress) {
      setContractsSet(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          {/* Navigation */}
          <nav className="absolute top-8 right-8">
            <WalletConnection />
          </nav>

          {/* Hero Content */}
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm">
                <Rocket className="w-4 h-4" />
                Flow EVM Launchpad
              </div>
              
              <h1 className="text-6xl md:text-8xl font-bold bg-gradient-flow bg-clip-text text-transparent leading-tight">
                Stake to Mint
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Stake FLOW to join the exclusive whitelist and mint premium NFTs on Flow EVM
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/20">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm">Secure Staking</span>
              </div>
              
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/20">
                <Gem className="w-5 h-5 text-secondary" />
                <span className="text-sm">Exclusive NFTs</span>
              </div>
            </div>

            {!contractsSet && (
              <div className="max-w-md mx-auto mt-8">
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-center text-lg">
                      Configure Contracts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="flowTokenAddress">FLOW Token Address</Label>
                      <Input
                        id="flowTokenAddress"
                        placeholder="0x..."
                        value={flowTokenAddress}
                        onChange={(e) => setFlowTokenAddress(e.target.value)}
                        className="font-mono"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="stakingContract">Staking Contract Address</Label>
                      <Input
                        id="stakingContract"
                        placeholder="0x..."
                        value={stakingContract}
                        onChange={(e) => setStakingContract(e.target.value)}
                        className="font-mono"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="nftContract">NFT Contract Address</Label>
                      <Input
                        id="nftContract"
                        placeholder="0x..."
                        value={nftContract}
                        onChange={(e) => setNftContract(e.target.value)}
                        className="font-mono"
                      />
                    </div>
                    
                    <Button
                      onClick={handleSetContracts}
                      disabled={!stakingContract || !nftContract || !flowTokenAddress}
                      className="w-full"
                      variant="flow"
                    >
                      Set Contracts
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Interface */}
      {contractsSet && (
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Your Launchpad Dashboard
              </h2>
              <p className="text-muted-foreground text-lg">
                Manage your stake and mint exclusive NFTs
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <StakingCard
                stakingContract={stakingContract}
                flowTokenAddress={flowTokenAddress}
                onStakeSuccess={() => setIsWhitelisted(true)}
              />
              
              <NFTMintCard
                nftContract={nftContract}
                stakingContract={stakingContract}
                isWhitelisted={isWhitelisted}
              />
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-primary/20 py-8 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-gradient-flow flex items-center justify-center">
                <Rocket className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">Flow NFT Launchpad</span>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="gap-2">
                <Github className="w-4 h-4" />
                GitHub
                <ExternalLink className="w-3 h-3" />
              </Button>
              
              <Button variant="ghost" size="sm" className="gap-2">
                <Twitter className="w-4 h-4" />
                Twitter
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>
          </div>
          
          <div className="text-center mt-6 pt-6 border-t border-primary/10">
            <p className="text-sm text-muted-foreground">
              Built on Flow EVM • Stake FLOW • Mint Exclusive NFTs
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
