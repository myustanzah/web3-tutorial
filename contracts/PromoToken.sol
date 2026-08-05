// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract PromoToken is ERC20, Ownable {

    uint256 public rewardAmount = 100 * 10 ** 18;
    uint256 public campaignEndTime;
    string  public campaignMessage;
    bool    public campaignActive;

    mapping(address => bool) public hasClaimed;

    event TokensClaimed(address indexed user, uint256 amount);
    event CampaignStarted(string message, uint256 endTime);
    event CampaignEnded();

    constructor() ERC20("PromoToken", "PROMO") Ownable(msg.sender) {
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }

    function startCampaign(
        string memory _message,
        uint256 _durationInDays
    ) external onlyOwner {
        campaignMessage = _message;
        campaignEndTime = block.timestamp + (_durationInDays * 1 days);
        campaignActive  = true;
        emit CampaignStarted(_message, campaignEndTime);
    }

    function endCampaign() external onlyOwner {
        campaignActive = false;
        emit CampaignEnded();
    }

    function setRewardAmount(uint256 _amount) external onlyOwner {
        rewardAmount = _amount * 10 ** 18;
    }

    function claimReward() external {
        require(campaignActive, "Campaign tidak aktif");
        require(block.timestamp < campaignEndTime, "Campaign sudah berakhir");
        require(!hasClaimed[msg.sender], "Kamu sudah klaim reward!");
        require(balanceOf(owner()) >= rewardAmount, "Token habis");

        hasClaimed[msg.sender] = true;
        _transfer(owner(), msg.sender, rewardAmount);
        emit TokensClaimed(msg.sender, rewardAmount);
    }

    function getCampaignStatus() external view returns (
        bool active,
        string memory message,
        uint256 endTime,
        uint256 rewardPerClaim,
        uint256 remainingTokens
    ) {
        return (
            campaignActive,
            campaignMessage,
            campaignEndTime,
            rewardAmount,
            balanceOf(owner())
        );
    }

    function checkIfClaimed(address user) external view returns (bool) {
        return hasClaimed[user];
    }
}