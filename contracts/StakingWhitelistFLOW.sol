// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract StakingWhitelistFLOW is ReentrancyGuard {
    IERC20 public immutable flowToken;
    mapping(address => uint256) public stakes;
    mapping(address => bool) public isWhitelisted;
    uint256 public minStake = 1 ether; // 1 FLOW token (assuming 18 decimals)

    event Staked(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);
    event Whitelisted(address indexed user);
    event RemovedFromWhitelist(address indexed user);

    constructor(address _flowToken) {
        flowToken = IERC20(_flowToken);
    }

    function stake(uint256 amount) external nonReentrant {
        require(amount > 0, "Must stake more than 0");
        require(flowToken.balanceOf(msg.sender) >= amount, "Insufficient FLOW balance");
        require(flowToken.allowance(msg.sender, address(this)) >= amount, "Insufficient allowance");

        // Transfer FLOW tokens from user to contract
        flowToken.transferFrom(msg.sender, address(this), amount);
        
        stakes[msg.sender] += amount;

        if (stakes[msg.sender] >= minStake && !isWhitelisted[msg.sender]) {
            isWhitelisted[msg.sender] = true;
            emit Whitelisted(msg.sender);
        }

        emit Staked(msg.sender, amount);
    }

    function withdraw(uint256 amount) external nonReentrant {
        require(stakes[msg.sender] >= amount, "Insufficient stake");

        stakes[msg.sender] -= amount;
        flowToken.transfer(msg.sender, amount);

        if (stakes[msg.sender] < minStake && isWhitelisted[msg.sender]) {
            isWhitelisted[msg.sender] = false;
            emit RemovedFromWhitelist(msg.sender);
        }

        emit Withdrawn(msg.sender, amount);
    }

    // External contract can check whitelist
    function checkWhitelist(address user) external view returns (bool) {
        return isWhitelisted[user];
    }

    // View function to get user's stake
    function getStake(address user) external view returns (uint256) {
        return stakes[user];
    }
}