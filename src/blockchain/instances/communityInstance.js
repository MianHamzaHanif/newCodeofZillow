import { Contract, ethers } from "ethers";
import { Community_Address } from "../addresses/addresses.js";
import Community_ABI from "../abis/Community.json";

// Create contract instance function
const createContractInstance = (provider) => {
  if (!provider) {
    throw new Error("Provider is required to create contract instance");
  }

  const contract = new Contract(
    Community_Address,
    Community_ABI,
    provider
  );

  return contract;
};

// Create contract instance with signer for write operations
const createContractInstanceWithSigner = (signer) => {
  if (!signer) {
    throw new Error("Signer is required to create contract instance with signer");
  }

  const contract = new Contract(
    Community_Address,
    Community_ABI,
    signer
  );

  return contract;
};

// Get user details from contract
const getUserDetails = async (provider, userAddress) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to get user details");
    }

    if (!userAddress) {
      throw new Error("User address is required");
    }

    // Create contract instance with provider
    const contract = createContractInstance(provider);

    // Call the userDetails function
    const userDetails = await contract.userDetails(userAddress);

    return {
      success: true,
      data: userDetails
    };
  } catch (error) {
    console.error("Error getting user details:", error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Join function with referral address
const joinCommunityWithReferral = async (signer, referralAddress) => {
  try {
    if (!signer) {
      throw new Error("Signer is required for join operation");
    }

    if (!referralAddress) {
      throw new Error("Referral address is required");
    }

    // Create contract instance with signer
    const contract = createContractInstanceWithSigner(signer);

    // Call the join function with only the referral address
    // The ABI shows join function takes only one parameter: _inviter
    const tx = await contract.join(referralAddress)

    // Wait for transaction to be mined
    const receipt = await tx.wait();

    return {
      success: true,
      transactionHash: tx.hash,
      receipt: receipt
    };
  } catch (error) {
    console.error("Error joining community with referral:", error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get total staked amount for a user
const getTotalStakedAmount = async (provider, userAddress) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to get total staked amount");
    }

    if (!userAddress) {
      throw new Error("User address is required");
    }

    // Create contract instance with provider
    const contract = createContractInstance(provider);

    // Call the userDetails function and get totalSelfDepositedAmount (index 6)
    const userDetails = await contract.userDetails(userAddress);
    const totalStakedAmount = userDetails[6]; // totalSelfDepositedAmount is at index 6

    return {
      success: true,
      data: totalStakedAmount
    };
  } catch (error) {
    console.error("Error getting total staked amount:", error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Check if inviter level is unlocked
const inviterLevelUnLock = async (provider, walletAddress, levelIndex) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to check inviter level unlock");
    }

    if (!walletAddress) {
      throw new Error("Wallet address is required");
    }

    if (levelIndex === undefined || levelIndex === null) {
      throw new Error("Level index is required");
    }

    // Validate level index (1-10)
    if (levelIndex < 1 || levelIndex > 10) {
      throw new Error("Level index must be between 1 and 10");
    }

    console.log(`Checking inviterLevelUnLock for address: ${walletAddress}, level: ${levelIndex}`);

    // Create contract instance with provider
    const contract = createContractInstance(provider);

    // Call the inviterLevelUnLock function
    // Parameters: wallet address and level index (0-based, so subtract 1)
    console.log(`Calling contract.inviterLevelUnLock(${walletAddress}, ${levelIndex - 1})`);
    const isUnlocked = await contract.inviterLevelUnLock(walletAddress, levelIndex - 1);

    console.log(`Level ${levelIndex} unlock status:`, isUnlocked);
    console.log(`Level ${levelIndex} isUnlocked type:`, typeof isUnlocked);
    console.log(`Level ${levelIndex} isUnlocked value:`, isUnlocked);

    return {
      success: true,
      data: {
        level: levelIndex,
        isUnlocked: isUnlocked,
        status: isUnlocked ? 'unlocked' : 'locked'
      }
    };
  } catch (error) {
    console.error("Error checking inviter level unlock:", error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Check all levels unlock status for a wallet
const getAllLevelsUnlockStatus = async (provider, walletAddress) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to check all levels unlock status");
    }

    if (!walletAddress) {
      throw new Error("Wallet address is required");
    }

    console.log(`Checking all levels unlock status for address: ${walletAddress}`);

    const levelsStatus = [];

    // Check all 10 levels (1-10)
    for (let level = 1; level <= 10; level++) {
      try {
        const result = await inviterLevelUnLock(provider, walletAddress, level);
        if (result.success) {
          levelsStatus.push(result.data);
        } else {
          console.error(`Error checking level ${level}:`, result.error);
          levelsStatus.push({
            level: level,
            isUnlocked: false,
            status: 'error',
            error: result.error
          });
        }
      } catch (error) {
        console.error(`Error checking level ${level}:`, error);
        levelsStatus.push({
          level: level,
          isUnlocked: false,
          status: 'error',
          error: error.message
        });
      }
    }

    return {
      success: true,
      data: levelsStatus
    };
  } catch (error) {
    console.error("Error checking all levels unlock status:", error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get inviter level unlock time
const getInviterLevelUnLockTime = async (provider, walletAddress, levelIndex) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to check inviter level unlock time");
    }

    if (!walletAddress) {
      throw new Error("Wallet address is required");
    }

    if (levelIndex === undefined || levelIndex === null) {
      throw new Error("Level index is required");
    }

    // Validate level index (1-10)
    if (levelIndex < 1 || levelIndex > 10) {
      throw new Error("Level index must be between 1 and 10");
    }

    console.log(`Getting inviterLevelUnLockTime for address: ${walletAddress}, level: ${levelIndex}`);

    // Create contract instance with provider
    const contract = createContractInstance(provider);

    // Check if the contract has the function before calling
    if (!contract.inviterLevelUnLockTime) {
      console.warn("inviterLevelUnLockTime function not found in contract");
      return {
        success: false,
        error: "Function not available in contract"
      };
    }

    // Call the inviterLevelUnLockTime function
    // Parameters: wallet address and level index (0-based, so subtract 1)
    console.log(`Calling contract.inviterLevelUnLockTime(${walletAddress}, ${levelIndex - 1})`);

    try {
      const unlockTime = await contract.inviterLevelUnLockTime(walletAddress, levelIndex - 1);
      console.log(`Level unlock time:`, unlockTime.toString());

      return {
        success: true,
        data: {
          level: levelIndex,
          unlockTime: unlockTime.toString(),
          timestamp: parseInt(unlockTime.toString())
        }
      };
    } catch (contractError) {
      console.error("Contract call failed:", contractError);

      // Check if it's a "missing revert data" error
      if (contractError.message && contractError.message.includes("missing revert data")) {
        return {
          success: false,
          error: "Contract function not implemented or network issue"
        };
      }

      throw contractError;
    }
  } catch (error) {
    console.error("Error getting inviter level unlock time:", error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get level team rewards calculation
const getLevelTeamDetails = async (provider, userAddress, level) => {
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

    // Create Community contract instance with provider
    const Contract = createContractInstance(provider);

    // Contract validation removed for simplicity

    // Step 1: Get inviter count for the level from Community contract
    console.log(`Calling inviterCount(${userAddress}, ${level})`);
    let inviterCount;
    try {
      // Check if contract has code deployed with error handling
      let code;
      try {
        code = await provider.getCode(Community_Address);
      } catch (getCodeError) {
        console.warn("Could not fetch contract code, proceeding with function call:", getCodeError.message);
        // Continue with function call even if getCode fails
      }

      if (code && code === '0x') {
        console.warn("No contract deployed at this address, returning empty data");
        return {
          success: true,
          data: { level: level, inviterCount: 0, teamRewards: [] },
          fallback: true
        };
      }

      inviterCount = await Contract.inviterCount(userAddress, level);
      console.log(`Inviter count for level ${level}:`, inviterCount.toString());
    } catch (error) {
      console.error(`Error calling inviterCount:`, error);
      // Return empty data instead of throwing error
      console.warn("Contract call failed, returning empty data");
      return {
        success: true,
        data: { level: level, inviterCount: 0, teamRewards: [] },
        fallback: true
      };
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
          nodeAddress = await Contract.inviterNodeAddress(userAddress, level, index);
          console.log(`Node address for level ${level}, index ${index}:`, nodeAddress);
        } catch (error) {
          console.error(`Error calling inviterNodeAddress for index ${index}:`, error);
          continue; // Skip this index and continue with next
        }

        // Step 4: Get user details for this address from Community contract
        try {
          const userDetailsResult = await getUserDetails(provider, nodeAddress);

          if (userDetailsResult.success && userDetailsResult.data) {
            // Step 5: Extract index 1 (timestamp) and index 6 (totalSelfDepositedAmount)
            const timestamp = userDetailsResult.data[1];
            const totalSelfDepositedAmountWei = userDetailsResult.data[6];
            const totalSelfDepositedAmount = ethers.formatEther(totalSelfDepositedAmountWei);

            console.log(`Timestamp for ${nodeAddress}:`, timestamp.toString());
            console.log(`Total self deposited amount for ${nodeAddress}:`, totalSelfDepositedAmount);

            teamRewards.push({
              address: nodeAddress,
              timestamp: timestamp.toString(),
              totalSelfDepositedAmount: totalSelfDepositedAmount
            });
          } else {
            console.error(`Error getting user details for ${nodeAddress}:`, userDetailsResult.error);
          }
        } catch (error) {
          console.error(`Error calling getUserDetails for ${nodeAddress}:`, error);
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


// Get CAchievementCR function
const getCAchievementCR = async (provider, userAddress) => {
  try {
    if (!provider) {
      throw new Error("Provider is required for getCAchievementCR");
    }
    if (!userAddress) {
      throw new Error("User address is required for getCAchievementCR");
    }

    const Contract = createContractInstance(provider);

    // Check if contract has code deployed with error handling
    let code;
    try {
      code = await provider.getCode(Community_Address);
    } catch (getCodeError) {
      console.warn("Could not fetch contract code, proceeding with function call:", getCodeError.message);
      // Continue with function call even if getCode fails
    }

    if (code && code === '0x') {
      console.warn("No contract deployed at this address, returning 0");
      return {
        success: true,
        data: "0",
        fallback: true
      };
    }

    const result = await Contract.getCAchievementCR(userAddress);
    const value = ethers.formatEther(result);

    return {
      success: true,
      data: value
    };
  } catch (error) {
    console.error("Error getting CAchievementCR:", error);
    return {
      success: false,
      error: error.message,
      data: "0"
    };
  }
};

// Get TAchievementCR function
const getTAchievementCR = async (provider, userAddress) => {
  try {
    if (!provider) {
      throw new Error("Provider is required for getTAchievementCR");
    }
    if (!userAddress) {
      throw new Error("User address is required for getTAchievementCR");
    }

    const Contract = createContractInstance(provider);

    // Check if contract has code deployed with error handling
    let code;
    try {
      code = await provider.getCode(Community_Address);
    } catch (getCodeError) {
      console.warn("Could not fetch contract code, proceeding with function call:", getCodeError.message);
      // Continue with function call even if getCode fails
    }

    if (code && code === '0x') {
      console.warn("No contract deployed at this address, returning 0");
      return {
        success: true,
        data: "0",
        fallback: true
      };
    }

    const result = await Contract.getTAchievementCR(userAddress);
    const value = ethers.formatEther(result);

    return {
      success: true,
      data: value
    };
  } catch (error) {
    console.error("Error getting TAchievementCR:", error);
    return {
      success: false,
      error: error.message,
      data: "0"
    };
  }
};

// Claim Achievement function
const claimAchievement = async (signer) => {
  try {
    if (!signer) {
      throw new Error("Signer is required for claim achievement operation");
    }

    const Contract = createContractInstanceWithSigner(signer);

    // Check if contract has code deployed with error handling
    let code;
    try {
      code = await signer.provider.getCode(Community_Address);
    } catch (getCodeError) {
      console.warn("Could not fetch contract code, proceeding with transaction:", getCodeError.message);
      // Continue with transaction even if getCode fails
    }

    if (code && code === '0x') {
      throw new Error("No contract deployed at this address");
    }

    // Call the claimAchievement function
    const tx = await Contract.Claimed({
      gasLimit: 500000 // Set a reasonable gas limit
    });

    // Wait for transaction to be mined
    const receipt = await tx.wait();

    return {
      success: true,
      transactionHash: tx.hash,
      receipt: receipt
    };
  } catch (error) {
    // Handle user rejection gracefully without logging
    if (error.code === 'ACTION_REJECTED' ||
      error.message.includes('User rejected') ||
      error.message.includes('user rejected') ||
      error.message.includes('User denied') ||
      error.message.includes('ethers-user-denied')) {
      return {
        success: false,
        error: "Transaction was cancelled by user"
      };
    }

    // Only log non-user-rejection errors
    console.error("Error claiming achievement:", error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Default export for easy importing
export {
  createContractInstance,
  createContractInstanceWithSigner,
  getUserDetails,
  joinCommunityWithReferral,
  getTotalStakedAmount,
  inviterLevelUnLock,
  getAllLevelsUnlockStatus,
  getInviterLevelUnLockTime,
  getLevelTeamDetails,
  getCAchievementCR,
  getTAchievementCR,
  claimAchievement
};
