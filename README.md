# 🚀 Flow NFT Launchpad

A beautiful, modern NFT launchpad built on Flow EVM that allows users to stake ETH to join an exclusive whitelist and mint premium NFTs.

![Flow NFT Launchpad](https://lovable.dev/opengraph-image-p98pqg.png)

## ✨ Features

- **🔒 Stake-to-Whitelist System**: Stake ETH to gain exclusive minting access
- **💎 Exclusive NFT Minting**: Only whitelisted users can mint premium NFTs
- **🌊 Flow EVM Integration**: Built for Flow blockchain ecosystem
- **💳 MetaMask Integration**: Seamless wallet connection experience
- **🎨 Beautiful UI**: Modern design with Flow-inspired gradients and glassmorphism
- **⚡ Real-time Status**: Live updates for staking and whitelist status

## 🛠 Technology Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **Blockchain**: Ethers.js for smart contract interaction
- **Design**: Custom design system with Flow branding

## 📋 Smart Contracts

### StakingWhitelist.sol
Handles ETH staking and whitelist management:
- Minimum stake: 1 ETH
- Automatic whitelist addition when threshold met
- Secure withdraw functionality
- Whitelist removal when stake falls below threshold

### LaunchpadNFT.sol
ERC-721 contract with whitelist restrictions:
- Only whitelisted addresses can mint
- Customizable token URIs
- Built-in security checks

## 🚀 Quick Start

### Prerequisites
- Node.js & npm installed
- MetaMask browser extension
- Smart contracts deployed on Flow EVM

### Installation

1. **Clone and install**:
   ```bash
   git clone <your-repo-url>
   cd flow-nft-launchpad
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Configure contracts**:
   - Connect your wallet
   - Enter your deployed contract addresses
   - Start staking and minting!

### Deploying Smart Contracts

1. **Deploy StakingWhitelist.sol** on Flow EVM using Remix
2. **Deploy LaunchpadNFT.sol** with StakingWhitelist address as constructor parameter
3. **Configure the frontend** with your contract addresses

## 💡 How It Works

1. **Connect Wallet**: Users connect MetaMask to the dApp
2. **Enter Contracts**: Configure deployed contract addresses  
3. **Stake ETH**: Stake minimum 1 ETH to join whitelist
4. **Mint NFTs**: Whitelisted users can mint exclusive NFTs
5. **Manage Stakes**: Withdraw stakes (removes whitelist status)

## 🎨 Design System

The project uses a comprehensive design system with:
- **Flow-inspired color palette**: Purple to blue gradients
- **Glassmorphism effects**: Subtle transparency and blur
- **Semantic tokens**: Consistent theming throughout
- **Responsive design**: Mobile-first approach
- **Smooth animations**: Engaging user interactions

## 🔐 Security Features

- **Secure staking contracts** with tested withdrawal mechanisms
- **Whitelist verification** before NFT minting
- **Protected minting** - only whitelisted addresses can mint
- **Transaction validation** with proper error handling

## 🌐 Deployment

Deploy easily using the built-in Lovable deployment:

1. Open your [Lovable Project](https://lovable.dev/projects/18a6abd8-eb82-4fcc-974f-f6a58653a307)
2. Click **Share → Publish**
3. Your launchpad is live!

## 📖 Contract Interaction

The frontend provides intuitive interfaces for:
- **Staking ETH** and viewing current stake
- **Checking whitelist status** in real-time
- **Minting NFTs** with custom metadata URIs
- **Withdrawing stakes** when needed

## 🎯 Key Benefits

- **Exclusive Access**: Create scarcity through staking requirements
- **Community Building**: Stakeholders become invested community members  
- **Fair Distribution**: Prevent bot attacks through stake requirements
- **Flexible NFTs**: Support for any metadata URI format

## 🤝 Contributing

Built with ❤️ on Flow EVM. Feel free to contribute improvements!

---

**Ready to launch your own NFT collection with exclusive staking mechanics? Deploy the contracts and start building your community!** 🚀