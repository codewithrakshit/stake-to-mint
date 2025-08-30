# Flow NFT Launchpad - Deployment & Connection Guide

## 📋 Prerequisites

1. **FLOW Token Contract**: You need the address of the FLOW token on Flow EVM
2. **MetaMask**: Connected to Flow EVM testnet/mainnet
3. **Remix IDE**: For deploying contracts

## 🚀 Step 1: Deploy Smart Contracts

### 1.1 Updated Smart Contract (Use This Instead)

I've created an updated `StakingWhitelistFLOW.sol` contract that handles FLOW tokens properly. Use the file in `/contracts/StakingWhitelistFLOW.sol` instead of your original contract.

**Key Changes:**
- Uses ERC-20 FLOW token instead of ETH
- Includes proper allowance checks
- Added ReentrancyGuard for security

### 1.2 Deployment Order

1. **Deploy StakingWhitelistFLOW.sol** first:
   - Constructor parameter: `_flowToken` = FLOW token contract address
   - Example: `0x...` (FLOW token address on Flow EVM)

2. **Deploy LaunchpadNFT.sol** second:
   - Constructor parameter: `whitelistContract` = deployed StakingWhitelistFLOW address
   - Your existing contract should work fine

### 1.3 Flow EVM Network Details

**Flow EVM Testnet:**
- Network Name: Flow EVM Testnet
- RPC URL: `https://testnet.evm.nodes.onflow.org`
- Chain ID: `545`
- Currency Symbol: `FLOW`
- Block Explorer: `https://evm-testnet.flowscan.org`

**Flow EVM Mainnet:**
- Network Name: Flow EVM Mainnet  
- RPC URL: `https://mainnet.evm.nodes.onflow.org`
- Chain ID: `747`
- Currency Symbol: `FLOW`
- Block Explorer: `https://evm.flowscan.org`

## 🔗 Step 2: Connect to Frontend

### 2.1 Get Contract Addresses

After deployment, copy these addresses:
- ✅ FLOW Token Address (you should already have this)
- ✅ StakingWhitelistFLOW Contract Address 
- ✅ LaunchpadNFT Contract Address

### 2.2 Configure Frontend

1. **Open your deployed app**
2. **Connect your MetaMask wallet** (make sure you're on Flow EVM network)
3. **Enter the three contract addresses**:
   - FLOW Token Address
   - Staking Contract Address  
   - NFT Contract Address
4. **Click "Set Contracts"**

### 2.3 Test the Flow

1. **Get FLOW Tokens**: Make sure your wallet has FLOW tokens
2. **Stake FLOW**: Enter amount (minimum 1 FLOW) and click "Stake FLOW"
   - This will prompt for token approval first, then staking
3. **Check Whitelist**: Your status should show "Whitelisted ✓"
4. **Mint NFT**: Enter metadata URI and mint your exclusive NFT

## ⚙️ FLOW Token Addresses

You'll need the official FLOW token contract address on Flow EVM:

**Flow EVM Testnet FLOW Token:**
- Address: `0x0000000000000000000000010000000000000000` (Flow native token wrapped)

**Flow EVM Mainnet FLOW Token:**
- Address: `0x0000000000000000000000010000000000000000` (Flow native token wrapped)

*Note: These are the wrapped FLOW addresses. Verify the correct addresses from official Flow documentation.*

## 🛠️ Troubleshooting

### Common Issues:

1. **"Insufficient allowance" error**:
   - The frontend handles token approval automatically
   - If it fails, try approving tokens manually in Remix

2. **"Not whitelisted" error**:
   - Make sure you've staked at least 1 FLOW token
   - Click "Refresh Status" to update whitelist status

3. **Transaction fails**:
   - Check you have enough FLOW for gas fees
   - Verify you're on the correct network (Flow EVM)
   - Make sure contract addresses are correct

### Manual Token Approval (if needed):

If automatic approval fails, you can approve tokens manually in Remix:

```solidity
// Call this on the FLOW token contract
approve(stakingContractAddress, amountToStake)
```

## 📝 Contract Verification

After deployment, consider verifying your contracts on Flow EVM block explorer for transparency:

1. Go to Flow EVM block explorer
2. Find your deployed contract
3. Click "Verify Contract"
4. Upload source code and constructor parameters

## 🎉 You're Ready!

Once contracts are deployed and configured, users can:
- ✅ Stake FLOW tokens to join whitelist
- ✅ Mint exclusive NFTs
- ✅ Withdraw their staked FLOW anytime
- ✅ Trade NFTs on Flow EVM marketplaces

Need help? Check the console logs in your browser's developer tools for detailed error messages.