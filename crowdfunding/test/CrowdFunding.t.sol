// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test, console} from "forge-std/Test.sol";
import {CrowdFunding} from "../src/CrowdFunding.sol";

contract CrowdFundingTest is Test {
    CrowdFunding public crowdFunding;
    address public owner = address(1);
    address public donor = address(2);

    function setUp() public {
        crowdFunding = new CrowdFunding();
        vm.deal(donor, 10 ether); // Give donor some ETH
    }

    /// ✅ Pass Case: Create a valid campaign
    function test_createCampaign_Success() public {
        uint futureDeadline = block.timestamp + 1 days;

        uint campaignId = crowdFunding.createCampaign(owner, "Test Campaign", "Description", 100, futureDeadline);
        assertEq(campaignId, 0, "Campaign ID mismatch");
        assertEq(crowdFunding.numberOfCampaigns(), 1, "Campaign count mismatch");
    }

    /// ❌ Fail Case: Create campaign with past deadline (should revert)
    function test_createCampaign_Fail_PastDeadline() public {
        uint pastDeadline = block.timestamp - 1 days;

        vm.expectRevert("The deadline time should be more than the current time");
        crowdFunding.createCampaign(owner, "Test Campaign", "Description", 100, pastDeadline);
    }

    /// ✅ Pass Case: Donate to a campaign successfully
    function test_donateToCampaign_Success() public {
        uint futureDeadline = block.timestamp + 1 days;
        uint campaignId = crowdFunding.createCampaign(owner, "Test Campaign", "Description", 100, futureDeadline);

        vm.prank(donor); // Set msg.sender as donor
        crowdFunding.donateToCampaign{value: 1 ether}(campaignId);

        (, uint256[] memory donations) = crowdFunding.getDonators(campaignId);
        assertEq(donations[0], 1 ether, "Donation amount mismatch");
    }

    /// ❌ Fail Case: Donate to non-existent campaign (should revert)
    function test_donateToCampaign_Fail_InvalidCampaign() public {
        vm.prank(donor);
        vm.expectRevert();
        crowdFunding.donateToCampaign{value: 1 ether}(100); // Campaign ID does not exist
    }

    /// ❌ Fail Case: Donate 0 ETH (should revert)
    function test_donateToCampaign_Fail_ZeroETH() public {
        uint futureDeadline = block.timestamp + 1 days;
        uint campaignId = crowdFunding.createCampaign(owner, "Test Campaign", "Description", 100, futureDeadline);

        vm.prank(donor);
        vm.expectRevert(); // Donation should not be zero
        crowdFunding.donateToCampaign{value: 0}(campaignId);
    }

    /// ✅ Pass Case: Get all campaigns
    function test_getCampaigns_Success() public {
        uint futureDeadline = block.timestamp + 1 days;
        crowdFunding.createCampaign(owner, "Campaign 1", "Description 1", 100, futureDeadline);
        crowdFunding.createCampaign(owner, "Campaign 2", "Description 2", 200, futureDeadline);

        CrowdFunding.Campaign[] memory campaigns = crowdFunding.getCampaigns();
        assertEq(campaigns.length, 2, "Campaign count mismatch");
    }
}
