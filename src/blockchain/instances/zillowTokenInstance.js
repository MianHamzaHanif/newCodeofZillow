import { Contract, ethers } from "ethers";
import { ZillowToken_ADDRESS } from "../addresses/addresses.js";
import ZillowToken_ABI from "../abis/ZillowToken.json";

// Create contract instance function
const createContractInstance = (provider) => {
  if (!provider) {
    throw new Error("Provider is required to create contract instance");
  }

  const contract = new Contract(
    ZillowToken_ADDRESS,
    ZillowToken_ABI,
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
    ZillowToken_ADDRESS,
    ZillowToken_ABI,
    signer
  );

  return contract;
};

// Get token balance for a specific address
const getTokenBalance = async (provider, userAddress) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to get token balance");
    }

    if (!userAddress) {
      throw new Error("User address is required");
    }

    // Check if contract is deployed
    let code;
    let networkInfo;
    try {
      // Get network information for better error reporting
      networkInfo = await provider.getNetwork();
      console.log("Current network:", networkInfo);

      code = await provider.getCode(ZillowToken_ADDRESS);
      console.log("Contract code at address:", code ? "Found" : "Not found");
    } catch (rpcError) {
      console.warn("RPC error during contract deployment check:", rpcError.message);
      // Continue with transaction even if getCode fails
    }

    if (code && code === '0x') {
      const networkName = networkInfo ? networkInfo.name : 'unknown';
      throw new Error(`No contract deployed at address ${ZillowToken_ADDRESS} on network ${networkName}. Please check your network settings.`);
    }

    // Create contract instance with provider
    const contract = createContractInstance(provider);

    // Call the balanceOf function with additional error handling
    let balance;
    try {
      balance = await contract.balanceOf(userAddress);
    } catch (contractError) {
      console.warn("Contract call failed, checking for specific error types:", contractError.message);

      // Handle specific contract call errors with fallback
      if (contractError.message.includes('missing revert data')) {
        console.warn("Missing revert data - returning fallback balance");
        return {
          success: true,
          balance: "0.00",
          rawBalance: "0",
          fallback: true,
          error: "Contract call failed - using fallback balance"
        };
      } else if (contractError.message.includes('CALL_EXCEPTION')) {
        console.warn("Call exception - returning fallback balance");
        return {
          success: true,
          balance: "0.00",
          rawBalance: "0",
          fallback: true,
          error: "Contract call exception - using fallback balance"
        };
      } else if (contractError.message.includes('UNKNOWN_ERROR')) {
        console.warn("Unknown RPC error - returning fallback balance");
        return {
          success: true,
          balance: "0.00",
          rawBalance: "0",
          fallback: true,
          error: "Network connectivity issue - using fallback balance"
        };
      } else {
        throw contractError; // Re-throw if not a known error
      }
    }

    // Convert from wei to token units (assuming 18 decimals)
    const formattedBalance = ethers.formatEther(balance);

    return {
      success: true,
      balance: formattedBalance,
      rawBalance: balance.toString()
    };
  } catch (error) {
    console.error("Error getting token balance:", error);

    // Handle specific error types
    let errorMessage = error.message;

    if (error.message.includes('missing revert data')) {
      errorMessage = "Contract call failed - contract may not be deployed or RPC issue";
    } else if (error.message.includes('CALL_EXCEPTION')) {
      errorMessage = "Contract call exception - check contract deployment";
    } else if (error.message.includes('UNKNOWN_ERROR')) {
      errorMessage = "Unknown RPC error - network connectivity issue";
    } else if (error.message.includes('No contract deployed')) {
      errorMessage = "Token contract not found on current network. Please switch to the correct network or check contract deployment.";
    } else if (error.message.includes('network')) {
      errorMessage = "Network connectivity issue. Please check your network connection and try again.";
    }

    return {
      success: false,
      error: errorMessage
    };
  }
};

// Approve tokens for staking
const approveTokens = async (signer, spenderAddress, amount) => {
  try {
    if (!signer) {
      throw new Error("Signer is required for approval");
    }
    if (!spenderAddress) {
      throw new Error("Spender address is required");
    }
    if (!amount || amount <= 0) {
      throw new Error("Amount is required and must be greater than 0");
    }

    const contract = createContractInstanceWithSigner(signer);

    // Convert amount to wei (assuming 18 decimals)
    const amountInWei = ethers.parseEther(amount.toString());

    // Call the approve function
    const tx = await contract.approve(spenderAddress, amountInWei);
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
    console.error("Error approving tokens:", error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Check token allowance
const getAllowance = async (provider, ownerAddress, spenderAddress) => {
  try {
    if (!provider) {
      throw new Error("Provider is required to check allowance");
    }
    if (!ownerAddress) {
      throw new Error("Owner address is required");
    }
    if (!spenderAddress) {
      throw new Error("Spender address is required");
    }

    const contract = createContractInstance(provider);
    const allowance = await contract.allowance(ownerAddress, spenderAddress);

    // Convert from wei to token units
    const formattedAllowance = ethers.formatEther(allowance);

    return {
      success: true,
      allowance: formattedAllowance,
      rawAllowance: allowance.toString()
    };
  } catch (error) {
    console.error("Error checking allowance:", error);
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
  getTokenBalance,
  approveTokens,
  getAllowance
};