// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script, console} from "forge-std/Script.sol";
import {CrowdFunding} from "../src/CrowdFunding.sol";

contract CrowdFundingScript is Script {
    CrowdFunding public crowdFunding;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        crowdFunding = new CrowdFunding();

        vm.stopBroadcast();
    }
}



// forge script script/CrowdFunding.s.sol:CrowdFundingScript --fork-url "$rpc_url" --broadcast --private-key "$private_key"
// make .env file the root folder 
// export $(grep -v '^#' .env | xargs) after setting env variable load your env variable by this command becuse foundary donot load env varibale itself 
// exceute below two command to check your env varibale is loaded successfully
// echo "$rpc_url"
//echo "$private_key"
// forge clean 
// forge build
// forge script script/CrowdFunding.s.sol:CrowdFundingScript --fork-url "$rpc_url" --broadcast --private-key "$private_key" to deploy your smart contract





