import { Contract, ethers } from "ethers";
import { ZNetwork_Address } from "../addresses/addresses.js";
import ZNetwork_ABI from "../abis/ZNetwork.json";

// Create contract instance function
const createContractInstance = (provider) => {
  if (!provider) {
    throw new Error("Provider is required to create contract instance");
  }

  const contract = new Contract(
    ZNetwork_Address,
    ZNetwork_ABI,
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
    ZNetwork_Address,
    ZNetwork_ABI,
    signer
  );

  return contract;
};

// Deposit function for staking
const deposit = async (signer, amount) => {
  try {
    if (!signer) {
      throw new Error("Signer is required for deposit operation");
    }
    if (!amount || amount <= 0) {
      throw new Error("Amount is required and must be greater than 0");
    }

    const contract = createContractInstanceWithSigner(signer);

    // Convert amount to wei (assuming 18 decimals)
    const amountInWei = ethers.parseEther(amount.toString());
    console.log("amountInWei:", amountInWei);

    // Check if contract is deployed
    let code;
    try {
      code = await signer.provider.getCode(ZNetwork_Address);
    } catch (getCodeError) {
      console.warn("Could not fetch contract code, proceeding with call:", getCodeError.message);
    }

    if (code && code === '0x') {
      throw new Error("No contract deployed at this address");
    }

    // Estimate gas first
    let gasEstimate;
    try {
      gasEstimate = await contract.deposit.estimateGas(amountInWei);
      console.log("Gas estimate:", gasEstimate.toString());
    } catch (gasError) {
      console.warn("Gas estimation failed, using default gas limit:", gasError.message);
      gasEstimate = BigInt(300000); // Default gas limit as BigInt
    }

    // Add 20% buffer to gas estimate
    const gasLimit = (gasEstimate * BigInt(120)) / BigInt(100);
    console.log("Gas limit with buffer:", gasLimit.toString());

    // Execute transaction with gas limit
    const tx = await contract.deposit(amountInWei, {
      gasLimit: gasLimit
    });

    console.log("Transaction sent:", tx.hash);
    const receipt = await tx.wait();

    // After successful deposit, call join function
    try {
      console.log("Calling join function after successful deposit...");
      const joinTx = await contract.join();
      const joinReceipt = await joinTx.wait();
      console.log("Join transaction successful:", joinTx.hash);

      return {
        success: true,
        transactionHash: tx.hash,
        receipt: receipt,
        joinTransactionHash: joinTx.hash,
        joinReceipt: joinReceipt
      };
    } catch (joinError) {
      console.warn("Join function failed, but deposit was successful:", joinError.message);
      return {
        success: true,
        transactionHash: tx.hash,
        receipt: receipt,
        joinError: joinError.message
      };
    }
  } catch (error) {
    console.error("Error depositing:", error);

    // Handle specific error types
    let errorMessage = error.message;

    if (error.code === 'CALL_EXCEPTION') {
      errorMessage = "Contract call failed. Please check if the contract is deployed and you have sufficient balance.";
    } else if (error.code === 'INSUFFICIENT_FUNDS') {
      errorMessage = "Insufficient funds for gas or transaction amount.";
    } else if (error.message.includes('missing revert data')) {
      errorMessage = "Transaction failed during execution. Please check your balance and try again.";
    } else if (error.message.includes('user rejected')) {
      errorMessage = "Transaction was cancelled by user.";
    }

    return {
      success: false,
      error: errorMessage
    };
  }
};

// Get stake length for a user
const getStakeLength = async (provider, address) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to get stake length");
    }
    if (!address) {
      throw new Error("Address is required");
    }

    const contract = createContractInstance(provider);
    const stakeLength = await contract.getStakeLength(address);
    console.log("Stake length:", stakeLength);

    return {
      success: true,
      data: stakeLength
    };
  } catch (error) {
    console.error("Error getting stake length:", error);

    // Simple error message
    const errorMessage = error.message;

    return {
      success: false,
      error: errorMessage
    };
  }
};

// Get user stake details by index
const getUserStakeDetails = async (provider, address, index) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to get user stake details");
    }
    if (!address) {
      throw new Error("Address is required");
    }
    if (index === undefined || index === null) {
      throw new Error("Index is required");
    }

    const contract = createContractInstance(provider);
    const stakeDetails = await contract.userStakeDetails(address, index);
    console.log("Stake details:", stakeDetails);

    return {
      success: true,
      data: stakeDetails
    };
  } catch (error) {
    console.error("Error getting user stake details:", error);

    // Simple error message
    const errorMessage = error.message;

    return {
      success: false,
      error: errorMessage
    };
  }
};

// Get all user stakes
const getAllUserStakes = async (provider, address) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to get all user stakes");
    }
    if (!address) {
      throw new Error("Address is required");
    }

    // Get stake length first
    const lengthResult = await getStakeLength(provider, address);
    if (!lengthResult.success) {
      return lengthResult;
    }

    const stakeLength = Number(lengthResult.data);
    console.log("Stake length:", stakeLength);

    if (stakeLength === 0) {
      return {
        success: true,
        data: []
      };
    }

    // Loop through all stakes
    const allStakes = [];
    for (let i = 0; i < stakeLength; i++) {
      const stakeResult = await getUserStakeDetails(provider, address, i);
      if (stakeResult.success) {
        // Extract values from indices 0, 1, 2, 3
        const stakeData = {
          index: i,
          amount: stakeResult.data[0], // index 0
          reward: stakeResult.data[1], // index 1
          duration: stakeResult.data[2], // index 2
          timestamp: stakeResult.data[3] // index 3
        };
        allStakes.push(stakeData);
      } else {
        console.error(`Error getting stake at index ${i}:`, stakeResult.error);
      }
    }

    return {
      success: true,
      data: allStakes
    };
  } catch (error) {
    console.error("Error getting all user stakes:", error);

    // Simple error message
    const errorMessage = error.message;

    return {
      success: false,
      error: errorMessage
    };
  }
};

// Get total network members
const getTotalNetworkMembers = async (provider) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to get total network members");
    }

    const contract = createContractInstance(provider);
    const totalMembers = await contract.totalNetworkMembers();
    console.log("Total members:", totalMembers);

    return {
      success: true,
      data: totalMembers
    };
  } catch (error) {
    console.error("Error getting total network members:", error);

    // Simple error message
    const errorMessage = error.message;

    return {
      success: false,
      error: errorMessage
    };
  }
};

// Get total deposit in network
const getTotalDepositInNetwork = async (provider) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to get total deposit in network");
    }

    const contract = createContractInstance(provider);
    const totalDeposit = await contract.totalDepositInNetwork();
    console.log("Total deposit:", totalDeposit);

    return {
      success: true,
      data: totalDeposit
    };
  } catch (error) {
    console.error("Error getting total deposit in network:", error);

    // Simple error message
    const errorMessage = error.message;

    return {
      success: false,
      error: errorMessage
    };
  }
};

// Get total active deposit in network
const getTotalActiveDepositInNetwork = async (provider) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to get total active deposit in network");
    }

    const contract = createContractInstance(provider);
    const totalActiveDeposit = await contract.totalActiveDepositInNetwork();
    console.log("Total active deposit:", totalActiveDeposit);

    return {
      success: true,
      data: totalActiveDeposit
    };
  } catch (error) {
    console.error("Error getting total active deposit in network:", error);

    // Simple error message
    const errorMessage = error.message;

    return {
      success: false,
      error: errorMessage
    };
  }
};

// Default export for easy importing
export {
  createContractInstance,
  createContractInstanceWithSigner,
  deposit,
  getStakeLength,
  getUserStakeDetails,
  getAllUserStakes,
  getTotalNetworkMembers,
  getTotalDepositInNetwork,
  getTotalActiveDepositInNetwork
};