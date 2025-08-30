import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useWallet } from '@/hooks/useWallet';
import { ethers } from 'ethers';
import { toast } from '@/hooks/use-toast';
import { Coins, TrendingUp, ArrowUpRight } from 'lucide-react';

interface StakingCardProps {
  stakingContract: string;
  flowTokenAddress: string;
  onStakeSuccess?: () => void;
}

export function StakingCard({ stakingContract, flowTokenAddress, onStakeSuccess }: StakingCardProps) {
  const { signer, isConnected } = useWallet();
  const [stakeAmount, setStakeAmount] = useState('');
  const [currentStake, setCurrentStake] = useState('0');
  const [isWhitelisted, setIsWhitelisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const STAKING_ABI = [
    "function stake(uint256 amount) external",
    "function withdraw(uint256 amount) external", 
    "function stakes(address user) external view returns (uint256)",
    "function checkWhitelist(address user) external view returns (bool)",
    "function minStake() external view returns (uint256)"
  ];

  const FLOW_TOKEN_ABI = [
    "function approve(address spender, uint256 amount) external returns (bool)",
    "function allowance(address owner, address spender) external view returns (uint256)",
    "function balanceOf(address account) external view returns (uint256)"
  ];

  const handleStake = async () => {
    if (!signer || !stakeAmount) return;

    try {
      setIsLoading(true);
      const flowContract = new ethers.Contract(flowTokenAddress, FLOW_TOKEN_ABI, signer);
      const stakingContractInstance = new ethers.Contract(stakingContract, STAKING_ABI, signer);
      
      const amount = ethers.parseEther(stakeAmount);
      
      // Check allowance
      const userAddress = await signer.getAddress();
      const allowance = await flowContract.allowance(userAddress, stakingContract);
      
      // Approve if needed
      if (allowance < amount) {
        const approveTx = await flowContract.approve(stakingContract, amount);
        await approveTx.wait();
      }
      
      // Stake tokens
      const tx = await stakingContractInstance.stake(amount);
      await tx.wait();
      
      toast({
        title: "Staking Successful!",
        description: `Successfully staked ${stakeAmount} FLOW`,
      });
      
      setStakeAmount('');
      checkStakeStatus();
      onStakeSuccess?.();
    } catch (error) {
      console.error('Staking failed:', error);
      toast({
        title: "Staking Failed",
        description: "Transaction failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const checkStakeStatus = async () => {
    if (!signer) return;

    try {
      const contract = new ethers.Contract(stakingContract, STAKING_ABI, signer);
      const userAddress = await signer.getAddress();
      
      const [stake, whitelisted] = await Promise.all([
        contract.stakes(userAddress),
        contract.checkWhitelist(userAddress)
      ]);
      
      setCurrentStake(ethers.formatEther(stake));
      setIsWhitelisted(whitelisted);
    } catch (error) {
      console.error('Failed to check stake status:', error);
    }
  };

  const progressValue = Math.min((parseFloat(currentStake) / 1) * 100, 100);

  return (
    <Card className="bg-gradient-glass backdrop-blur-sm border-primary/20 shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="w-5 h-5 text-primary" />
          Stake FLOW to Join Whitelist
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Current Stake</span>
            <span className="font-mono">{currentStake} FLOW</span>
          </div>
          <Progress value={progressValue} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 FLOW</span>
            <span>1 FLOW (Required)</span>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
          <div className={`w-2 h-2 rounded-full ${isWhitelisted ? 'bg-success' : 'bg-muted-foreground'} animate-pulse`} />
          <span className="text-sm">
            {isWhitelisted ? 'Whitelisted ✓' : 'Not Whitelisted'}
          </span>
        </div>

        <div className="space-y-2">
          <Label htmlFor="stakeAmount">Amount to Stake (FLOW)</Label>
          <Input
            id="stakeAmount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.0"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(e.target.value)}
            className="font-mono"
          />
        </div>

        <Button
          onClick={handleStake}
          disabled={!isConnected || !stakeAmount || isLoading}
          className="w-full transition-all duration-300"
          variant="flow"
        >
          {isLoading ? (
            "Processing..."
          ) : (
            <>
              <TrendingUp className="w-4 h-4 mr-2" />
              Stake FLOW
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>

        <Button
          variant="outline"
          onClick={checkStakeStatus}
          className="w-full border-primary/20 hover:bg-primary/10"
        >
          Refresh Status
        </Button>
      </CardContent>
    </Card>
  );
}