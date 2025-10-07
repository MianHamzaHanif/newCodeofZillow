import { Contract, ethers } from "ethers";
import { AllPool_Address } from "../addresses/addresses.js";
import allPool_ABI from "../abis/allPool.json";

// Create contract instance function
const createContractInstance = (provider) => {
    if (!provider) {
        throw new Error("Provider is required to create contract instance");
    }

    const contract = new Contract(
        AllPool_Address,
        allPool_ABI,
        provider
    );

    return contract;
};

// Get CPoolCR value
const getCPoolCR = async (provider, address) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for getCPoolCR");
        }

        if (!address) {
            throw new Error("Address is required for getCPoolCR");
        }

        const contract = createContractInstance(provider);

        // Check if contract has code deployed with error handling
        let code;
        try {
            code = await provider.getCode(AllPool_Address);
        } catch (getCodeError) {
            console.warn("Could not fetch contract code, proceeding with call:", getCodeError.message);
            // Continue with call even if getCode fails
        }

        if (code && code === '0x') {
            throw new Error("No contract deployed at this address");
        }

        // Call the getCPoolCR function with address parameter
        const result = await contract.getCPoolCR(address);

        // Format the result to ether
        const formattedResult = ethers.formatEther(result);

        return {
            success: true,
            data: formattedResult
        };
    } catch (error) {
        console.error("Error fetching CPoolCR:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Get TPoolCR value
const getTPoolCR = async (provider, address) => {
    try {
        if (!provider) {
            throw new Error("Provider is required for getTPoolCR");
        }

        if (!address) {
            throw new Error("Address is required for getTPoolCR");
        }

        const contract = createContractInstance(provider);

        // Check if contract has code deployed with error handling
        let code;
        try {
            code = await provider.getCode(AllPool_Address);
        } catch (getCodeError) {
            console.warn("Could not fetch contract code, proceeding with call:", getCodeError.message);
            // Continue with call even if getCode fails
        }

        if (code && code === '0x') {
            throw new Error("No contract deployed at this address");
        }

        // Call the getTPoolCR function with address parameter
        const result = await contract.getTPooCR(address);

        // Format the result to ether
        const formattedResult = ethers.formatEther(result);

        return {
            success: true,
            data: formattedResult
        };
    } catch (error) {
        console.error("Error fetching TPoolCR:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Create contract instance with signer for write operations
const createContractInstanceWithSigner = (signer) => {
    if (!signer) {
        throw new Error("Signer is required to create contract instance with signer");
    }

    const contract = new Contract(
        AllPool_Address,
        allPool_ABI,
        signer
    );

    return contract;
};

// Claim Pool Rewards function
const claimPoolRewards = async (signer) => {
    try {
        if (!signer) {
            throw new Error("Signer is required for claim pool rewards operation");
        }

        const contract = createContractInstanceWithSigner(signer);

        // Check if contract has code deployed with error handling
        let code;
        try {
            code = await signer.provider.getCode(AllPool_Address);
        } catch (getCodeError) {
            console.warn("Could not fetch contract code, proceeding with transaction:", getCodeError.message);
            // Continue with transaction even if getCode fails
        }

        if (code && code === '0x') {
            throw new Error("No contract deployed at this address");
        }

        // Call the Claimed function
        const tx = await contract.Claimed({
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
        console.error("Error claiming pool rewards:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Export functions
export {
    createContractInstance,
    getCPoolCR,
    getTPoolCR,
    claimPoolRewards
};