import { Contract, ethers } from "ethers";
import { RewardNetwork_Address, Community_Address } from "../addresses/addresses.js";
import RewardNetwork_ABI from "../abis/RewardNetwork.json";
import { getUserDetails, createContractInstance as createCommunityContractInstance } from "./communityInstance.js";

// Create contract instance function
const createContractInstance = (provider) => {
    if (!provider) {
        throw new Error("Provider is required to create contract instance");
    }

    const contract = new Contract(
        RewardNetwork_Address,
        RewardNetwork_ABI,
        provider
    );

    return contract;
};

// Validate contract deployment
const validateContract = async (provider) => {
    try {
        const contract = createContractInstance(provider);
        // Try to call a simple view function to check if contract is deployed
        await contract.calculateSelfReward("0x0000000000000000000000000000000000000000");
        return { success: true, deployed: true };
    } catch (error) {
        console.error("Contract validation failed:", error);
        return { success: false, deployed: false, error: error.message };
    }
};

// Get user reward details (calculateSelfReward and userTotalWSRAmount)
const getUserRewardDetails = async (provider, userAddress) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for user reward details calculation");
        }

        if (!userAddress) {
            throw new Error("User address is required");
        }

        console.log(`Getting user reward details for address: ${userAddress}`);

        // Create RewardNetwork contract instance with provider
        const rewardContract = createContractInstance(provider);

        // Call calculateSelfReward function
        console.log(`Calling calculateSelfReward(${userAddress})`);
        const calculateSelfRewardWei = await rewardContract.calculateSelfReward(userAddress);
        const calculateSelfReward = ethers.formatEther(calculateSelfRewardWei);

        // Call userTotalWSRAmount function
        console.log(`Calling userTotalWSRAmount(${userAddress})`);
        let userTotalWSRAmountWei;
        try {
            userTotalWSRAmountWei = await rewardContract.userTotalWSRAmount(userAddress);
        } catch (error) {
            console.error(`Error calling userTotalWSRAmount:`, error);
            // If userTotalWSRAmount fails, use 0 as fallback
            userTotalWSRAmountWei = "0";
        }
        const userTotalWSRAmount = ethers.formatEther(userTotalWSRAmountWei);

        // Calculate the difference (calculateSelfReward - userTotalWSRAmount)
        const finalRewardWei = calculateSelfRewardWei - userTotalWSRAmountWei;
        const finalReward = ethers.formatEther(finalRewardWei);

        console.log(`CalculateSelfReward for ${userAddress}:`, calculateSelfReward);
        console.log(`UserTotalWSRAmount for ${userAddress}:`, userTotalWSRAmount);
        console.log(`Final reward (calculateSelfReward - userTotalWSRAmount):`, finalReward);

        return {
            success: true,
            data: {
                address: userAddress,
                calculateSelfReward: calculateSelfReward,
                userTotalWSRAmount: userTotalWSRAmount,
                finalReward: finalReward
            }
        };
    } catch (error) {
        console.error("Error getting user reward details:", error);
        return {
            success: false,
            error: error.message,
            data: {
                address: userAddress,
                calculateSelfReward: "0",
                userTotalWSRAmount: "0",
                finalReward: "0"
            }
        };
    }
};

// Get team reward details (calculateTeamReward and userTotalWTRAmount)
const getTeamRewardDetails = async (provider, userAddress) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for team reward details calculation");
        }

        if (!userAddress) {
            throw new Error("User address is required");
        }

        console.log(`Getting team reward details for address: ${userAddress}`);

        // Create RewardNetwork contract instance with provider
        const rewardContract = createContractInstance(provider);

        // Call calculateTeamReward function
        console.log(`Calling calculateTeamReward(${userAddress})`);
        const calculateTeamRewardWei = await rewardContract.calculateTeamReward(userAddress);
        const calculateTeamReward = ethers.formatEther(calculateTeamRewardWei);

        // Call userTotalWTRAmount function
        console.log(`Calling userTotalWTRAmount(${userAddress})`);
        let userTotalWTRAmountWei;
        try {
            userTotalWTRAmountWei = await rewardContract.userTotalWTRAmount(userAddress);
        } catch (error) {
            console.error(`Error calling userTotalWTRAmount:`, error);
            // If userTotalWTRAmount fails, use 0 as fallback
            userTotalWTRAmountWei = "0";
        }
        const userTotalWTRAmount = ethers.formatEther(userTotalWTRAmountWei);

        // Calculate the difference (calculateTeamReward - userTotalWTRAmount)
        const finalRewardWei = calculateTeamRewardWei - userTotalWTRAmountWei;
        const finalReward = ethers.formatEther(finalRewardWei);

        console.log(`CalculateTeamReward for ${userAddress}:`, calculateTeamReward);
        console.log(`UserTotalWTRAmount for ${userAddress}:`, userTotalWTRAmount);
        console.log(`Final reward (calculateTeamReward - userTotalWTRAmount):`, finalReward);

        return {
            success: true,
            data: {
                address: userAddress,
                calculateTeamReward: calculateTeamReward,
                userTotalWTRAmount: userTotalWTRAmount,
                finalReward: finalReward
            }
        };
    } catch (error) {
        console.error("Error getting team reward details:", error);
        return {
            success: false,
            error: error.message,
            data: {
                address: userAddress,
                calculateTeamReward: "0",
                userTotalWTRAmount: "0",
                finalReward: "0"
            }
        };
    }
};

// Get team reward for a specific address
const getTeamReward = async (provider, userAddress) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for team reward calculation");
        }

        if (!userAddress) {
            throw new Error("User address is required");
        }

        console.log(`Getting team reward for address: ${userAddress}`);

        // Create RewardNetwork contract instance with provider
        const rewardContract = createContractInstance(provider);

        // Call calculateTeamReward function
        console.log(`Calling calculateTeamReward(${userAddress})`);
        const teamRewardWei = await rewardContract.calculateTeamReward(userAddress);

        // Call userTotalWTRAmount function
        console.log(`Calling userTotalWTRAmount(${userAddress})`);
        let userTotalWTRAmountWei;
        try {
            userTotalWTRAmountWei = await rewardContract.userTotalWTRAmount(userAddress);
        } catch (error) {
            console.error(`Error calling userTotalWTRAmount:`, error);
            // If userTotalWTRAmount fails, use 0 as fallback
            userTotalWTRAmountWei = "0";
        }

        // Calculate the difference (teamRewardWei - userTotalWTRAmountWei)
        const finalRewardWei = teamRewardWei - userTotalWTRAmountWei;
        const teamReward = ethers.formatEther(finalRewardWei);

        console.log(`Team reward for ${userAddress}:`, teamReward);
        console.log(`User total WTR amount:`, ethers.formatEther(userTotalWTRAmountWei));
        console.log(`Final reward (teamReward - userTotalWTR):`, teamReward);

        return {
            success: true,
            data: {
                address: userAddress,
                teamReward: teamReward
            }
        };
    } catch (error) {
        console.error("Error getting team reward:", error);
        return {
            success: false,
            error: error.message,
            data: {
                address: userAddress,
                teamReward: "0"
            }
        };
    }
};

// Get level team rewards calculation
const getLevelTeamRewards = async (provider, userAddress, level) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for level team rewards calculation");
        }

        if (!userAddress) {
            throw new Error("User address is required");
        }

        if (level === undefined || level === null) {
            throw new Error("Level is required");
        }

        level = Number(level) - 1;

        console.log(`Getting level team rewards for address: ${userAddress}, level: ${level}`);

        // Create RewardNetwork contract instance with provider
        const rewardContract = createContractInstance(provider);

        // Create Community contract instance for inviterCount and inviterNodeAddress
        const communityContract = createCommunityContractInstance(provider);

        // Validate contract addresses
        console.log(`RewardNetwork contract address: ${RewardNetwork_Address}`);
        console.log(`Community contract address: ${Community_Address}`);

        // Validate contract deployment
        const contractValidation = await validateContract(provider);
        if (!contractValidation.success) {
            console.warn("Contract validation failed, but continuing with fallback data");
        }

        // Step 1: Get inviter count for the level from Community contract
        console.log(`Calling inviterCount(${userAddress}, ${level})`);
        let inviterCount;
        try {
            inviterCount = await communityContract.inviterCount(userAddress, level);
            console.log(`Inviter count for level ${level}:`, inviterCount.toString());
        } catch (error) {
            console.error(`Error calling inviterCount:`, error);
            throw new Error(`Failed to get inviter count: ${error.message}`);
        }

        const count = parseInt(inviterCount.toString());
        const teamRewards = [];

        // Step 2: Loop through the count to get addresses
        for (let index = 0; index < count; index++) {
            try {
                // Step 3: Get inviter node address from Community contract
                console.log(`Calling inviterNodeAddress(${userAddress}, ${level}, ${index})`);
                let nodeAddress;
                try {
                    nodeAddress = await communityContract.inviterNodeAddress(userAddress, level, index);
                    console.log(`Node address for level ${level}, index ${index}:`, nodeAddress);
                } catch (error) {
                    console.error(`Error calling inviterNodeAddress for index ${index}:`, error);
                    continue; // Skip this index and continue with next
                }

                // Step 4: Get user details for this address from Community contract
                const userDetailsResult = await getUserDetails(provider, nodeAddress);

                if (userDetailsResult.success && userDetailsResult.data) {
                    // Step 5: Extract index 6 (totalSelfDepositedAmount) and convert from wei to ether
                    const totalSelfDepositedAmountWei = userDetailsResult.data[6];
                    const totalSelfDepositedAmount = ethers.formatEther(totalSelfDepositedAmountWei);
                    console.log(`Total self deposited amount for ${nodeAddress}:`, totalSelfDepositedAmount);

                    // Step 6: Calculate team reward for this address using RewardNetwork contract and convert from wei to ether
                    console.log(`Calling calculateSelfReward(${nodeAddress})`);
                    let teamRewardWei;
                    try {
                        teamRewardWei = await rewardContract.calculateSelfReward(nodeAddress);
                        const teamReward = ethers.formatEther(teamRewardWei);
                        console.log(`Team reward for ${nodeAddress}:`, teamReward);
                    } catch (error) {
                        console.error(`Error calling calculateSelfReward for ${nodeAddress}:`, error);
                        // Continue with next address instead of failing completely
                        teamRewardWei = "0";
                    }

                    const teamReward = ethers.formatEther(teamRewardWei);

                    teamRewards.push({
                        address: nodeAddress,
                        totalSelfDepositedAmount: totalSelfDepositedAmount,
                        teamReward: teamReward
                    });
                } else {
                    console.error(`Error getting user details for ${nodeAddress}:`, userDetailsResult.error);
                }
            } catch (error) {
                console.error(`Error processing index ${index} for level ${level}:`, error);
            }
        }

        return {
            success: true,
            data: {
                level: level,
                inviterCount: count,
                teamRewards: teamRewards
            }
        };
    } catch (error) {
        console.error("Error getting level team rewards:", error);

        // Return a fallback response instead of complete failure
        return {
            success: false,
            error: error.message,
            data: {
                level: level,
                inviterCount: 0,
                teamRewards: [],
                fallback: true
            }
        };
    }
};

// Check if user has withdrawable funds
const checkWithdrawableBalance = async (provider, userAddress) => {
    try {
        if (!provider) {
            throw new Error("Provider is required to check withdrawable balance");
        }
        if (!userAddress) {
            throw new Error("User address is required");
        }

        const contract = new Contract(
            RewardNetwork_Address,
            RewardNetwork_ABI,
            provider
        );

        // Try to get user's withdrawable balance
        try {
            const balance = await contract.getUserWithdrawableBalance(userAddress);
            return {
                success: true,
                balance: balance.toString(),
                hasFunds: parseFloat(balance.toString()) > 0
            };
        } catch (balanceError) {
            console.warn("Could not check withdrawable balance:", balanceError.message);
            return {
                success: false,
                error: "Could not check withdrawable balance"
            };
        }
    } catch (error) {
        console.error("Error checking withdrawable balance:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Withdraw function
const withdraw = async (signer) => {
    try {
        if (!signer) {
            throw new Error("Signer is required for withdraw operation");
        }

        // Create contract instance with signer for write operations
        const contract = new Contract(
            RewardNetwork_Address,
            RewardNetwork_ABI,
            signer
        );

        // Check if contract has code deployed with error handling
        let code;
        try {
            code = await signer.provider.getCode(RewardNetwork_Address);
        } catch (getCodeError) {
            console.warn("Could not fetch contract code, proceeding with transaction:", getCodeError.message);
            // Continue with transaction even if getCode fails
        }

        if (code && code === '0x') {
            throw new Error("No contract deployed at this address");
        }

        // Note: Balance check removed as it may not be available in the contract
        // The withdraw function will handle the case when no funds are available

        // Call the withdraw function with enhanced error handling
        let tx, receipt;
        try {
            tx = await contract.withdraw({
                gasLimit: 500000 // Set a reasonable gas limit
            });

            // Wait for transaction to be mined
            receipt = await tx.wait();
        } catch (withdrawError) {
            console.error("Withdraw transaction failed:", withdrawError);

            // Handle specific withdraw failures
            if (withdrawError.message.includes('transaction execution reverted') ||
                withdrawError.code === 'CALL_EXCEPTION') {
                return {
                    success: false,
                    error: "Withdraw failed: No funds available to withdraw or contract conditions not met"
                };
            }

            // Re-throw other errors to be handled by outer catch
            throw withdrawError;
        }

        return {
            success: true,
            transactionHash: tx.hash,
            receipt: receipt
        };
    } catch (error) {
        console.error("Error during withdraw:", error);

        // Handle user rejection
        if (error.code === 'ACTION_REJECTED' || error.message.includes('User rejected')) {
            return {
                success: false,
                error: "Transaction was cancelled by user"
            };
        }

        // Handle transaction execution reverted
        if (error.message.includes('transaction execution reverted') ||
            error.code === 'CALL_EXCEPTION') {
            // Check if this is specifically a withdraw failure
            if (error.message.includes('transaction execution reverted')) {
                return {
                    success: false,
                    error: "Withdraw failed: No funds available to withdraw. Please check your rewards first."
                };
            }
            return {
                success: false,
                error: "Withdraw failed: No funds available to withdraw or contract conditions not met"
            };
        }

        // Provide better error message for missing revert data
        if (error.message.includes('missing revert data')) {
            return {
                success: false,
                error: "Contract not deployed or withdraw function not available"
            };
        }

        // Handle specific RPC errors
        if (error.message.includes('could not coalesce error') ||
            error.message.includes('Internal JSON-RPC error') ||
            error.code === 'UNKNOWN_ERROR') {
            return {
                success: false,
                error: "Network connectivity issue. Please check your connection and try again."
            };
        }

        return {
            success: false,
            error: error.message
        };
    }
};

// Get user PC achievements amount
const userPCAchievementsAmount = async (provider, address) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for userPC achievements amount");
        }

        if (!address) {
            throw new Error("Address is required for userPC achievements amount");
        }

        const contract = createContractInstance(provider);

        // Check if contract has code deployed with error handling
        let code;
        try {
            code = await provider.getCode(RewardNetwork_Address);
        } catch (getCodeError) {
            console.warn("Could not fetch contract code, proceeding with call:", getCodeError.message);
            // Continue with call even if getCode fails
        }

        if (code && code === '0x') {
            throw new Error("No contract deployed at this address");
        }

        // Call the userPCAchievementsAmount function with address parameter
        const result = await contract.userPCAchievementsAmount(address);

        // Format the result to ether
        const formattedResult = ethers.formatEther(result);

        return {
            success: true,
            data: formattedResult
        };
    } catch (error) {
        console.error("Error fetching userPC achievements amount:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Get user TW achievements amount
const userTWAchievementsAmount = async (provider, address) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for userTW achievements amount");
        }

        if (!address) {
            throw new Error("Address is required for userTW achievements amount");
        }

        const contract = createContractInstance(provider);

        // Check if contract has code deployed with error handling
        let code;
        try {
            code = await provider.getCode(RewardNetwork_Address);
        } catch (getCodeError) {
            console.warn("Could not fetch contract code, proceeding with call:", getCodeError.message);
            // Continue with call even if getCode fails
        }

        if (code && code === '0x') {
            throw new Error("No contract deployed at this address");
        }

        // Call the userTWAchievementsAmount function with address parameter
        const result = await contract.userTWAchievementsAmount(address);

        // Format the result to ether
        const formattedResult = ethers.formatEther(result);

        return {
            success: true,
            data: formattedResult
        };
    } catch (error) {
        console.error("Error fetching userTW achievements amount:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Get user PC pool amount
const userPCPoolAmount = async (provider, address) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for userPC pool amount");
        }

        if (!address) {
            throw new Error("Address is required for userPC pool amount");
        }

        const contract = createContractInstance(provider);

        // Check if contract has code deployed with error handling
        let code;
        try {
            code = await provider.getCode(RewardNetwork_Address);
        } catch (getCodeError) {
            console.warn("Could not fetch contract code, proceeding with call:", getCodeError.message);
            // Continue with call even if getCode fails
        }

        if (code && code === '0x') {
            throw new Error("No contract deployed at this address");
        }

        // Call the userPCPoolAmount function with address parameter
        const result = await contract.userPCPoolAmount(address);

        // Format the result to ether
        const formattedResult = ethers.formatEther(result);

        return {
            success: true,
            data: formattedResult
        };
    } catch (error) {
        console.error("Error fetching userPC pool amount:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Get user TW pool amount
const userTWPoolAmount = async (provider, address) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for userTW pool amount");
        }

        if (!address) {
            throw new Error("Address is required for userTW pool amount");
        }

        const contract = createContractInstance(provider);

        // Check if contract has code deployed with error handling
        let code;
        try {
            code = await provider.getCode(RewardNetwork_Address);
        } catch (getCodeError) {
            console.warn("Could not fetch contract code, proceeding with call:", getCodeError.message);
            // Continue with call even if getCode fails
        }

        if (code && code === '0x') {
            throw new Error("No contract deployed at this address");
        }

        // Call the userTWPoolAmount function with address parameter
        const result = await contract.userTWPoolAmount(address);

        // Format the result to ether
        const formattedResult = ethers.formatEther(result);

        return {
            success: true,
            data: formattedResult
        };
    } catch (error) {
        console.error("Error fetching userTW pool amount:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Get user withdraw information
const getUserWithdrawInfo = async (provider, address) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for user withdraw info");
        }

        if (!address) {
            throw new Error("Address is required for user withdraw info");
        }

        const contract = createContractInstance(provider);

        // Check if contract has code deployed with error handling
        let code;
        try {
            code = await provider.getCode(RewardNetwork_Address);
        } catch (getCodeError) {
            console.warn("Could not fetch contract code, proceeding with call:", getCodeError.message);
            // Continue with call even if getCode fails
        }

        if (code && code === '0x') {
            throw new Error("No contract deployed at this address");
        }

        console.log(`Getting withdraw info for address: ${address}`);

        // Try to get withdraw info length first
        let infoLength = 0;
        try {
            console.log(`Calling getWithdrawInfoLength(${address})`);
            const length = await contract.getWithdrawInfoLength(address);
            infoLength = parseInt(length.toString());
            console.log(`Withdraw info length for ${address}:`, infoLength);
        } catch (lengthError) {
            console.warn("getWithdrawInfoLength function not available or failed:", lengthError.message);
            // If the function doesn't exist, return empty data
            return {
                success: true,
                data: {
                    address: address,
                    length: 0,
                    withdrawInfo: [],
                    fallback: true,
                    message: "Withdraw info functions not available in this contract"
                }
            };
        }

        const withdrawInfoList = [];

        // Step 2: Loop through the length to get each withdraw info
        for (let index = 0; index < infoLength; index++) {
            try {
                console.log(`Calling userWithdrawInfo(${address}, ${index})`);
                const withdrawInfo = await contract.userWithdrawInfo(address, index);

                // Check if withdrawInfo is valid
                if (!withdrawInfo) {
                    console.warn(`No withdraw info returned for index ${index}`);
                    return;
                }

                console.log(`Raw withdraw info for index ${index}:`, withdrawInfo);

                // Convert withdraw info to readable format with null checks
                const withdrawAmount = withdrawInfo.amount ? ethers.formatEther(withdrawInfo.amount) : "0.0000";

                // Handle timestamp with fallback
                let timestamp = "0";
                let formattedTime = "Date not available";

                if (withdrawInfo.time && withdrawInfo.time.toString) {
                    timestamp = withdrawInfo.time.toString();

                    try {
                        const timestampNum = parseInt(timestamp);

                        if (timestampNum === 0) {
                            formattedTime = "Pending confirmation";
                        } else {
                            const withdrawTime = new Date(timestampNum * 1000);

                            if (isNaN(withdrawTime.getTime())) {
                                formattedTime = "Invalid timestamp";
                            } else {
                                formattedTime = withdrawTime.toLocaleString('en-US', {
                                    year: 'numeric',
                                    month: 'numeric',
                                    day: 'numeric',
                                    hour: 'numeric',
                                    minute: '2-digit',
                                    second: '2-digit',
                                    hour12: true
                                });
                            }
                        }
                    } catch {
                        formattedTime = "Date error";
                    }
                } else {
                    formattedTime = "No timestamp data";
                }

                withdrawInfoList.push({
                    index: index,
                    amount: withdrawAmount,
                    timestamp: timestamp,
                    formattedTime: formattedTime,
                    rawData: withdrawInfo
                });

                console.log(`Withdraw info ${index} for ${address}:`, {
                    amount: withdrawAmount,
                    time: timestamp
                });
            } catch (error) {
                console.error(`Error getting withdraw info for index ${index}:`, error);
                // Continue with next index instead of failing completely
            }
        }

        return {
            success: true,
            data: {
                address: address,
                length: infoLength,
                withdrawInfo: withdrawInfoList
            }
        };
    } catch (error) {
        console.error("Error fetching user withdraw info:", error);

        // Handle specific error cases
        if (error.message.includes('missing revert data') ||
            error.message.includes('CALL_EXCEPTION') ||
            error.code === 'CALL_EXCEPTION') {
            return {
                success: true,
                data: {
                    address: address,
                    length: 0,
                    withdrawInfo: [],
                    fallback: true,
                    message: "Withdraw info functions not available in this contract version"
                }
            };
        }

        return {
            success: false,
            error: error.message,
            data: {
                address: address,
                length: 0,
                withdrawInfo: []
            }
        };
    }
};

// Default export for easy importing
export {
    createContractInstance,
    validateContract,
    getUserRewardDetails,
    getTeamRewardDetails,
    getTeamReward,
    getLevelTeamRewards,
    withdraw,
    checkWithdrawableBalance,
    getUserWithdrawInfo,
    userPCAchievementsAmount,
    userTWAchievementsAmount,
    userPCPoolAmount,
    userTWPoolAmount
};

