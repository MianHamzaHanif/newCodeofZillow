'use client';

import React, { useState, useEffect } from 'react';
import { useAccount, useWalletClient } from 'wagmi';
import { getTokenBalance, approveTokens, getAllowance } from '@/blockchain/instances/zillowTokenInstance';
import { deposit } from '@/blockchain/instances/ZNetworkInstance';
import { getUserDetails } from '@/blockchain/instances/communityInstance';
import { ZNetwork_Address } from '@/blockchain/addresses/addresses';
import { BrowserProvider, ethers } from 'ethers';
import './ZillowStake.css';
import ZillowStakingCards from './ZillowStakingCards';
// import { log } from 'console';

/* Coin icon */
const CoinSVG = () => (
  <svg className="coin-svg" viewBox="0 0 128 128" aria-hidden="true">
    <defs>
      {/* face + rim */}
      <linearGradient id="coinFace" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF176" />
        <stop offset="55%" stopColor="#FFD54F" />
        <stop offset="100%" stopColor="#FEE600" />
      </linearGradient>
      <linearGradient id="coinRim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE97A" />
        <stop offset="100%" stopColor="#FDBA12" />
      </linearGradient>

      {/* soft inner bevel on the Z */}
      <filter id="zShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="1.4" stdDeviation="1.2" floodColor="rgba(0,0,0,.25)" />
      </filter>

      {/* soft rim highlight */}
      <radialGradient id="rimGlow" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="rgba(255,255,255,.35)" />
        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
      </radialGradient>
    </defs>

    {/* rim + face */}
    <circle cx="64" cy="64" r="56" fill="url(#coinRim)" />
    <circle cx="64" cy="64" r="48" fill="url(#coinFace)" />

    {/* subtle rim highlight */}
    <circle cx="56" cy="52" r="40" fill="url(#rimGlow)" opacity=".35" />

    {/* ==== "Z" glyph ==== */}
    <g filter="url(#zShadow)" transform="translate(34 40)">
      {/* top bar */}
      <rect x="0" y="0" width="60" height="12" rx="6" fill="#FFF59D" />
      {/* diagonal bar (top-right to bottom-left) */}
      <rect x="10" y="18" width="48" height="12" rx="6"
        transform="rotate(-28 34 24)" fill="#F6C400" />
      {/* bottom bar */}
      <rect x="0" y="40" width="60" height="12" rx="6" fill="#FFF59D" />
      {/* small inner sheen on the diagonal */}
      <rect x="10" y="18" width="48" height="6" rx="3"
        transform="rotate(-28 34 24)" fill="rgba(255,255,255,.35)" />
    </g>
  </svg>
);

const ZillowStake: React.FC = () => {
  // const [selectedPeriod, setSelectedPeriod] = useState<'7' | '14' | '30' | '60'>('7');
  const [amountTop, setAmountTop] = useState('0.00');
  // const [amountBottom, setAmountBottom] = useState('0.00');
  const [tokenBalance, setTokenBalance] = useState('0.00');
  const [isLoadingBalance, setIsLoadingBalance] = useState(false);
  const [isStaking, setIsStaking] = useState(false);
  const [stakeMessage, setStakeMessage] = useState('');
  const [stakeMessageType, setStakeMessageType] = useState('');
  const [showSuccessNotification, setShowSuccessNotification] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [selectedPercentage, setSelectedPercentage] = useState(1);
  const [isLoadingStakedAmount, setIsLoadingStakedAmount] = useState(false);
  const [index2Value, setIndex2Value] = useState('0.00');
  const [index3Value, setIndex3Value] = useState('0.00');
  const [index4Value, setIndex4Value] = useState('0.00');
  const [index6Value, setIndex6Value] = useState('0.00');
  const [index7Value, setIndex7Value] = useState('0.00');

  // Wagmi hooks
  const { address, isConnected } = useAccount();
  const { data: walletClient } = useWalletClient();

  // Auto-close success notification after 5 seconds
  useEffect(() => {
    if (showSuccessNotification) {
      const timer = setTimeout(() => {
        setShowSuccessNotification(false);
        setSuccessMessage('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showSuccessNotification]);

  // Handle circle click to set percentage
  const handleCircleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isConnected || !tokenBalance || parseFloat(tokenBalance) <= 0) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const clickX = event.clientX - centerX;
    const clickY = event.clientY - centerY;

    // Calculate angle from center (0 degrees is at 3 o'clock, going counter-clockwise)
    let angle = Math.atan2(clickY, clickX) * (180 / Math.PI);

    // Convert to 0-360 range and adjust for our circle starting at -90 degrees
    angle = (angle + 90 + 360) % 360;

    // Convert angle to percentage (0-100%)
    const percentage = Math.max(1, Math.round((angle / 360) * 100));

    // Update the selected percentage
    setSelectedPercentage(percentage);

    // Calculate amount based on percentage
    const balance = parseFloat(tokenBalance);
    const amount = (balance * percentage) / 100;

    // Set the amount in the input field
    setAmountTop(amount.toFixed(2));

    console.log('Circle clicked:', { angle, percentage, amount });
  };

  // Fetch token balance when wallet connects or address changes
  useEffect(() => {
    const fetchTokenBalance = async () => {
      if (isConnected && address && walletClient) {
        setIsLoadingBalance(true);
        try {
          // Convert wallet client to ethers provider
          const provider = new BrowserProvider(walletClient);

          // Get token balance
          const result = await getTokenBalance(provider, address!);
          console.log('Token balance:', result);

          if (result.success && result.balance) {
            const balance = parseFloat(result.balance);
            if (!isNaN(balance)) {
              setTokenBalance(balance.toFixed(2));
              console.log('Token balance:', result.balance);

              // Log if this is a fallback balance
              if (result.fallback) {
                console.warn('Using fallback balance due to contract call failure');
              }
            } else {
              console.error('Invalid balance format:', result.balance);
              setTokenBalance('0.00');
            }
          } else {
            console.error('Error fetching token balance:', result.error);
            // Handle specific error types
            if (result.error.includes('missing revert data')) {
              console.warn('Contract call failed - using fallback balance display');
              setTokenBalance('0.00'); // Show 0.00 as fallback
            } else if (result.error.includes('contract may not be deployed')) {
              console.warn('Token contract not deployed - using fallback balance display');
              setTokenBalance('0.00'); // Show 0.00 as fallback
            } else {
              setTokenBalance('0.00');
            }
          }
        } catch (error) {
          console.error('Error fetching token balance:', error);
          setTokenBalance('0.00');
        } finally {
          setIsLoadingBalance(false);
        }
      } else {
        setTokenBalance('0.00');
      }
    };

    fetchTokenBalance();
  }, [isConnected, address, walletClient]);

  // Function to refresh all page data after staking
  const refreshAllPageData = async () => {
    if (isConnected && address && walletClient) {
      console.log('🔄 Refreshing all page data after staking...');

      // Set loading states
      setIsLoadingStakedAmount(true);
      setIsLoadingBalance(true);

      try {
        // Convert wallet client to ethers provider
        const provider = new BrowserProvider(walletClient);

        // 1. Refresh token balance
        console.log('📊 Refreshing token balance...');
        const balanceResult = await getTokenBalance(provider, address!);
        if (balanceResult.success && balanceResult.balance) {
          setTokenBalance(parseFloat(balanceResult.balance).toFixed(2));
          console.log('✅ Token balance updated:', balanceResult.balance);
        }

        // 2. Refresh staking details (user details)
        console.log('📈 Refreshing staking details...');
        const userDetailsResult = await getUserDetails(provider, address!);
        if (userDetailsResult.success && userDetailsResult.data) {
          // Extract values from different indices
          const index2Wei = userDetailsResult.data[2]; // depositTM
          const index3Wei = userDetailsResult.data[3]; // countDI
          const index4Wei = userDetailsResult.data[4]; // totalTMDeposit
          const index6Wei = userDetailsResult.data[6]; // totalSelfDepositedAmount
          const index7Wei = userDetailsResult.data[7]; // totalActiveSelfDepositedAmount

          // Convert from wei to readable format
          const index2Value = parseFloat(index2Wei.toString());
          const index3Value = parseFloat(index3Wei.toString());
          const index4Value = parseFloat(ethers.formatEther(index4Wei));
          const index6Value = parseFloat(ethers.formatEther(index6Wei));
          const index7Value = parseFloat(ethers.formatEther(index7Wei));

          // Set all values
          setIndex2Value(index2Value.toFixed(0));
          setIndex3Value(index3Value.toFixed(0));
          setIndex4Value(index4Value.toFixed(2));
          setIndex6Value(index6Value.toFixed(2));
          setIndex7Value(index7Value.toFixed(2));

          console.log('✅ Staking details updated:', {
            index2Value: index2Value.toFixed(0),
            index3Value: index3Value.toFixed(0),
            index4Value: index4Value.toFixed(2),
            index6Value: index6Value.toFixed(2),
            index7Value: index7Value.toFixed(2)
          });
        }

        // 3. Trigger page refresh for other components
        console.log('🔄 Triggering page refresh for other components...');

        // Dispatch custom event to notify other components
        window.dispatchEvent(new CustomEvent('stakingCompleted', {
          detail: {
            timestamp: Date.now(),
            userAddress: address
          }
        }));

        console.log('✅ All page data refreshed successfully!');

      } catch (error) {
        console.error('❌ Error refreshing page data:', error);
      } finally {
        setIsLoadingStakedAmount(false);
        setIsLoadingBalance(false);
      }
    }
  };

  // Function to refresh staking data (legacy - keeping for compatibility)
  // const refreshStakingData = async () => {
  //   await refreshAllPageData();
  // };

  // Fetch all user data when wallet connects or address changes
  useEffect(() => {
    const fetchAllUserData = async () => {
      if (isConnected && address && walletClient) {
        setIsLoadingStakedAmount(true);
        try {
          // Convert wallet client to ethers provider
          const provider = new BrowserProvider(walletClient);

          // Get user details and extract all required values
          const result = await getUserDetails(provider, address!);
          console.log('User details:', result);

          if (result.success && result.data) {
            // Extract values from different indices
            const index2Wei = result.data[2]; // depositTM
            const index3Wei = result.data[3]; // countDI
            const index4Wei = result.data[4]; // totalTMDeposit
            const index6Wei = result.data[6]; // totalSelfDepositedAmount
            const index7Wei = result.data[7]; // totalActiveSelfDepositedAmount

            console.log('Raw values:', { index2Wei, index3Wei, index4Wei, index6Wei, index7Wei });

            // Convert from wei to readable format (assuming 18 decimals)
            const index2Value = parseFloat(index2Wei.toString());
            const index3Value = parseFloat(index3Wei.toString()); // countDI is a count, not a wei value
            const index4Value = parseFloat(ethers.formatEther(index4Wei));
            const index6Value = parseFloat(ethers.formatEther(index6Wei));
            const index7Value = parseFloat(ethers.formatEther(index7Wei));


            // Set all values
            setIndex2Value(index2Value.toFixed(0));
            setIndex3Value(index3Value.toFixed(0));
            setIndex4Value(index4Value.toFixed(2));
            setIndex6Value(index6Value.toFixed(2));
            setIndex7Value(index7Value.toFixed(2));

          } else {
            console.error('Error fetching user details:', result.error);
            // Reset all values on error
            setIndex2Value('0');
            setIndex3Value('0');
            setIndex4Value('0.00');
            setIndex6Value('0.00');
            setIndex7Value('0.00');
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          // Reset all values on error
          setIndex2Value('0');
          setIndex3Value('0');
          setIndex4Value('0.00');
          setIndex6Value('0.00');
          setIndex7Value('0.00');
        } finally {
          setIsLoadingStakedAmount(false);
        }
      } else {
        // Reset all values when not connected
        setIndex2Value('0');
        setIndex3Value('0');
        setIndex4Value('0.00');
        setIndex6Value('0.00');
        setIndex7Value('0.00');
      }
    };

    fetchAllUserData();
  }, [isConnected, address, walletClient]);

  // const periods = [
  //   { days: '7', label: '7 DAYS' },
  //   { days: '14', label: '14 DAYS' },
  //   { days: '30', label: '30 DAYS' },
  //   { days: '60', label: '60 DAYS' },
  // ] as const;

  // Handle stake function
  const handleStake = async () => {
    if (!isConnected || !walletClient) {
      setStakeMessage('Please connect your wallet first');
      setStakeMessageType('error');
      return;
    }

    if (!amountTop || parseFloat(amountTop) <= 0) {
      setStakeMessage('Please enter a valid amount to stake');
      setStakeMessageType('error');
      return;
    }

    // Token balance will be checked using getTokenBalance function in the main flow

    setIsStaking(true);
    setStakeMessage('');
    setStakeMessageType('');

    try {
      // Convert wallet client to ethers signer
      const provider = new BrowserProvider(walletClient);
      const signer = await provider.getSigner();

      // Only check user's token balance and gas - no contract checks needed

      // Step 0.1: Check user's ZYLO token balance using getTokenBalance
      const tokenBalanceResult = await getTokenBalance(provider, address!);
      if (!tokenBalanceResult.success) {
        // Handle specific error types with user-friendly messages
        let errorMessage = tokenBalanceResult.error;
        if (tokenBalanceResult.error.includes('missing revert data')) {
          errorMessage = "Unable to check token balance. Please check your network connection and try again.";
        } else if (tokenBalanceResult.error.includes('contract may not be deployed')) {
          errorMessage = "Token contract not found. Please check your network settings.";
        } else if (tokenBalanceResult.error.includes('Token contract not found on current network')) {
          errorMessage = "Token contract not available on current network. Please switch to the correct network (BSC Mainnet) and try again.";
        } else if (tokenBalanceResult.error.includes('RPC issue')) {
          errorMessage = "Network connection issue. Please try again in a moment.";
        } else if (tokenBalanceResult.error.includes('network')) {
          errorMessage = "Network connectivity issue. Please check your network connection and try again.";
        }

        // Show warning but allow user to continue
        setStakeMessage(`Warning: ${errorMessage}. Proceeding with staking attempt...`);
        setStakeMessageType('info');

        // Set a default balance for continuation
        console.warn('Balance check failed, proceeding with assumed balance of 0');
      }

      const currentTokenBalance = tokenBalanceResult.success
        ? (tokenBalanceResult.balance ? parseFloat(tokenBalanceResult.balance) : 0)
        : 0; // Use 0 if balance check failed
      const requiredAmount = parseFloat(amountTop);

      if (currentTokenBalance <= 0) {
        setStakeMessage('You have no ZYLO tokens to stake. Please acquire some ZYLO tokens first.');
        setStakeMessageType('error');
        return;
      }

      if (requiredAmount > currentTokenBalance) {
        setStakeMessage(`Insufficient ZYLO token balance. You have ${currentTokenBalance.toFixed(2)} ZYLO, trying to stake ${requiredAmount} ZYLO`);
        setStakeMessageType('error');
        return;
      }

      // Convert amount to wei (1e18) for blockchain operations
      const amountInWei = ethers.parseEther(amountTop);
      console.log('Amount in wei:', amountInWei.toString());

      console.log('Token balance check passed:', currentTokenBalance, 'ZYLO');

      // Check if contract addresses are correct
      console.log('Contract addresses:', {
        ZillowToken_ADDRESS: "0x5334f96cb5d91dFE29FBAA9E6832efd8C01cDA91",
        ZNetwork_Address: ZNetwork_Address
      });

      // Step 0.5: Check user's BNB balance for gas
      const userBalance = await provider.getBalance(address!);
      const userBalanceInBNB = parseFloat(ethers.formatEther(userBalance));
      const minGasBalance = 0.005; // Minimum 0.005 BNB for gas

      if (userBalanceInBNB < minGasBalance) {
        setStakeMessage(`Insufficient BNB for gas fees. Current: ${userBalanceInBNB.toFixed(4)} BNB, Required: ${minGasBalance} BNB`);
        setStakeMessageType('error');
        return;
      }

      console.log('User BNB balance check passed:', userBalanceInBNB, 'BNB');

      // Step 1: Check if tokens are already approved
      setStakeMessage('Checking token allowance...');
      setStakeMessageType('info');

      const allowanceResult = await getAllowance(provider, address, ZNetwork_Address);

      if (!allowanceResult.success) {
        setStakeMessage(`Failed to check allowance: ${allowanceResult.error}`);
        setStakeMessageType('error');
        return;
      }

      const currentAllowance = parseFloat(allowanceResult.allowance || '0');

      console.log('Allowance check:', {
        currentAllowance,
        requiredAmount,
        isApproved: currentAllowance >= requiredAmount
      });

      if (currentAllowance >= requiredAmount) {
        // Tokens already approved, skip approval step
        setStakeMessage('Tokens already approved! Proceeding to stake...');
        setStakeMessageType('info');
        setSuccessMessage('Tokens already approved! Proceeding to stake...');
        setShowSuccessNotification(true);
      } else {
        // Need to approve tokens
        setStakeMessage('Approving ZYLO tokens for staking...');
        setStakeMessageType('info');
        setSuccessMessage('Please approve the token transaction in your wallet...');
        setShowSuccessNotification(true);

        console.log('Approving tokens:', {
          amount: amountTop,
          spender: ZNetwork_Address,
          user: address
        });

        const approveResult = await approveTokens(signer, ZNetwork_Address, amountTop);

        console.log('Approval result:', approveResult);

        if (!approveResult.success) {
          setStakeMessage(`Token approval failed: ${approveResult.error}`);
          setStakeMessageType('error');
          return;
        }

        setStakeMessage('Tokens approved! Now staking...');
        setStakeMessageType('info');
        setSuccessMessage('Tokens approved! Now staking...');
        setShowSuccessNotification(true);
      }

      // Wait a moment for approval to be processed
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Step 3: Call the deposit function
      console.log('Calling deposit function with details:', {
        amount: amountTop,
        amountInWei: amountInWei.toString(),
        contractAddress: ZNetwork_Address,
        userAddress: address
      });

      const depositResult = await deposit(signer, amountTop);

      console.log('Deposit result:', depositResult);

      if (depositResult.success) {
        // Show success notification
        setSuccessMessage(`Successfully staked ${amountTop} ZYLO! You are now part of the network.`);
        setShowSuccessNotification(true);

        // Clear any existing messages
        setStakeMessage('');
        setStakeMessageType('');
        setAmountTop('0.00');

        // Refresh balance after successful stake
        const balanceResult = await getTokenBalance(provider, address!);
        if (balanceResult.success && balanceResult.balance) {
          setTokenBalance(parseFloat(balanceResult.balance).toFixed(2));
        }

        // Refresh all page data automatically
        console.log('🔄 Refreshing all page data after successful stake...');
        await refreshAllPageData();
      } else {
        setStakeMessage(`Staking failed: ${depositResult.error}`);
        setStakeMessageType('error');
      }
    } catch (error) {
      console.error('Error staking:', error);
      setStakeMessage(`Staking failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setStakeMessageType('error');
    } finally {
      setIsStaking(false);
    }
  };

  /* APY ring math */
  const apy = 10;
  const SIZE = 168;
  const STROKE = 18;
  const R = (SIZE / 2) - (STROKE / 2) - 6;
  const C = 2 * Math.PI * R;
  const dashOffset = C * (1 - selectedPercentage / 100);

  // Dynamic color based on percentage
  const getProgressColor = (percentage: number) => {
    if (percentage <= 25) return '#ff4444'; // Red for low percentage
    if (percentage <= 50) return '#ffaa00'; // Orange for medium-low
    if (percentage <= 75) return '#ffdd00'; // Yellow for medium-high
    return '#00ff88'; // Green for high percentage
  };

  const progressColor = getProgressColor(selectedPercentage);

  return (
    <section className="ido-section position-relative py-5">
      {/* Ambient glows + dotted texture */}
      <div className="bg-ambient" aria-hidden="true" />

      <div className="container-fluid">
        <div className="row g-4 align-items-start">
          {/* ================= TOTAL STAKED CARDS ROW ================= */}
          <div className="col-lg-6 mb-4">
            <div className="glass h-auto position-relative">
              <div className="card-inner">
                {/* Frosted "Total Staked" chip - smaller size */}
                <div className="total-chip total-chip-right mb-3 coin-anchor">
                  <span className="total-label text-nowrap" style={{ color: '#FEE739' }}>TOTAL USER SELF STAKED</span>
                  <span className="total-value">
                    {isLoadingStakedAmount ? 'Loading...' : `${index6Value} `}
                    <span style={{ color: '#FEE739' }}>ZYLO</span>
                  </span>

                  {/* Coin (anchored to the chip, angled, with halo & shadow) */}
                  <span className="coin-wrap" aria-hidden="true">
                    <i className="coin-halo" />
                    <i className="coin-shadow" />
                    <CoinSVG />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mb-4">
            <div className="glass h-auto position-relative">
              <div className="card-inner">
                {/* Frosted "Total Staked" chip - smaller size */}
                <div className="total-chip total-chip-right mb-3 coin-anchor">
                  <span className="total-label text-nowrap" style={{ color: '#FEE739' }}>TOTAL USER ACTIVE STAKED</span>
                  <span className="total-value">
                    {isLoadingStakedAmount ? 'Loading...' : `${index7Value} `}
                    <span style={{ color: '#FEE739' }}>ZYLO</span>
                  </span>

                  {/* Coin (anchored to the chip, angled, with halo & shadow) */}
                  <span className="coin-wrap-right" aria-hidden="true">
                    <i className="coin-halo" />
                    <i className="coin-shadow" />
                    <CoinSVG />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= LEFT ================= */}
          <div className="col-lg-6">
            <div className="glass h-auto position-relative">
              <div className="card-inner">
                <h3 className="card-title mb-2 text-nowrap" style={{ color: '#FEE739' }}>STAKE ZYLO</h3>

                {/* metrics + ring */}
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3 stake-head">
                  <div className="flex-grow-1">
                    <div className="m-label text-nowrap" style={{ color: '#FEE739' }}>Balance</div>
                    <div className="m-value large text-nowrap">
                      {isLoadingBalance ? (
                        <span className="text-warning">Loading...</span>
                      ) : (
                        <>
                          {tokenBalance} <span style={{ color: '#FEE739' }}>ZYLO</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="ring-col">
                    <div
                      className="apy-svg"
                      role="img"
                      aria-label={`APY ${apy}%`}
                      style={{ cursor: 'pointer', position: 'relative' }}
                    >

                      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
                        <defs>
                          <filter id="ringShadow" x="-40%" y="-40%" width="180%" height="180%">
                            <feDropShadow dx="0" dy="16" stdDeviation="10" floodColor="rgba(0,255,163,0.24)" />
                          </filter>
                        </defs>

                        <circle cx={SIZE / 2} cy={SIZE / 2} r={(SIZE / 2) - 20}
                          fill="none" stroke="rgba(0,255,163,0.20)" strokeWidth="2" />
                        <circle cx={SIZE / 2} cy={SIZE / 2} r={(SIZE / 2) - 30}
                          fill="var(--darker-bg)" stroke="rgba(0,255,163,0.22)" strokeWidth="1" />

                        <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`} filter="url(#ringShadow)">
                          <circle cx={SIZE / 2} cy={SIZE / 2} r={R}
                            fill="none" stroke="rgba(0,255,163,0.16)" strokeWidth={STROKE} />
                          <circle cx={SIZE / 2} cy={SIZE / 2} r={R}
                            fill="none" stroke={progressColor} strokeWidth={STROKE}
                            strokeLinecap="round" strokeDasharray={C} strokeDashoffset={dashOffset} />
                        </g>

                      </svg>
                      <div className="apy-center">{selectedPercentage}%</div>

                      {/* Clickable overlay */}
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          cursor: 'pointer',
                          zIndex: 10
                        }}
                        onClick={handleCircleClick}
                      />
                    </div>
                  </div>
                </div>
                <div className="mb-3 position-relative">
                  <input
                    className="z-input w-100"
                    type="text"
                    inputMode="decimal"
                    value={amountTop}
                    onChange={(e) => setAmountTop(e.target.value)}
                    placeholder="0.00"
                  />
                  <button
                    type="button"
                    className="max-chip"
                    onClick={() => setAmountTop(tokenBalance)}
                    disabled={!isConnected || isLoadingBalance}
                  >
                    MAX
                  </button>
                </div>

                {/* input 2 + CTA */}
                <div className="d-flex gap-3 align-items-center stake-row">
                  <button
                    type="button"
                    className="zbtn cta w-100"
                    onClick={handleStake}
                    disabled={isStaking || !isConnected}
                  >
                    {isStaking ? 'Staking...' : 'Stake Now'}
                  </button>
                </div>

                {/* Stake message display */}
                {stakeMessage && (
                  <div className={`alert ${stakeMessageType === 'success' ? 'alert-success' :
                    stakeMessageType === 'info' ? 'alert-info' :
                      'alert-danger'
                    } mt-3`}>
                    {stakeMessage}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="col-lg-6">
            <ZillowStakingCards
              index2Value={index2Value}
              index3Value={index3Value}
              index4Value={index4Value}
              isLoading={isLoadingStakedAmount}
            />
          </div>
          {/* /RIGHT */}
        </div>
      </div>

      {/* Success Notification */}
      {
        showSuccessNotification && (
          <div className="success-notification">
            <div className="success-notification-content">
              <div className="success-icon">✅</div>
              <div className="success-text">{successMessage}</div>
              <button
                className="success-close-btn"
                onClick={() => {
                  setShowSuccessNotification(false);
                  setSuccessMessage('');
                }}
              >
                ×
              </button>
            </div>
          </div>
        )
      }
    </section>
  );
};

export default ZillowStake;
