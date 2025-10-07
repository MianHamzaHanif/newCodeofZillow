'use client';

import React, { JSX, useState, useEffect } from 'react';
import { useAccount, useWalletClient } from 'wagmi';
import { BrowserProvider, ethers } from 'ethers';
import { getUserDetails } from '@/blockchain/instances/communityInstance';
import { getUserRewardDetails, getTeamRewardDetails, userTWAchievementsAmount, userPCAchievementsAmount, userTWPoolAmount, userPCPoolAmount } from '@/blockchain/instances/rewadNetworkInstance';
import './WithdrawStaticsCards.css';

type Card = { title: string; icon: 'stake' | 'level' | 'waste' | 'wallet' | 'coins' | 'bars' | 'wasteMini' | 'trophy' };

const ICON: Record<Card['icon'], JSX.Element> = {
    stake: (
        <svg className="z-icon" viewBox="0 0 64 64" aria-hidden="true">
            <defs>
                <linearGradient id="coinStack" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFF176" />
                    <stop offset="100%" stopColor="var(--primary-yellow)" />
                </linearGradient>
            </defs>
            <g fill="url(#coinStack)" stroke="#09141a" strokeWidth="2">
                <ellipse cx="22" cy="44" rx="10" ry="6" />
                <ellipse cx="32" cy="36" rx="10" ry="6" />
                <ellipse cx="42" cy="28" rx="10" ry="6" />
            </g>
        </svg>
    ),
    level: (
        <svg className="z-icon" viewBox="0 0 64 64" aria-hidden="true">
            <g fill="var(--primary-yellow)" stroke="#09141a" strokeWidth="2" strokeLinejoin="round">
                <circle cx="32" cy="32" r="10" />
                <circle cx="16" cy="16" r="6" />
                <circle cx="48" cy="16" r="6" />
                <circle cx="16" cy="48" r="6" />
                <circle cx="48" cy="48" r="6" />
                <path d="M16 16 L32 32 M48 16 L32 32 M16 48 L32 32 M48 48 L32 32" />
            </g>
        </svg>
    ),
    waste: (
        <svg className="z-icon" viewBox="0 0 64 64" aria-hidden="true">
            <g fill="var(--primary-yellow)" stroke="#09141a" strokeWidth="2">
                <rect x="18" y="22" width="28" height="28" rx="6" />
                <rect x="16" y="18" width="32" height="6" rx="3" />
                <circle cx="40" cy="14" r="1.5" fill="#09141a" />
                <circle cx="44" cy="10" r="1.5" fill="#09141a" />
            </g>
        </svg>
    ),
    wallet: (
        <svg className="z-icon" viewBox="0 0 64 64" aria-hidden="true">
            <g fill="var(--primary-yellow)" stroke="#09141a" strokeWidth="2">
                <rect x="10" y="22" width="44" height="22" rx="8" />
                <circle cx="44" cy="33" r="4" fill="#09141a" />
                <rect x="10" y="18" width="34" height="6" rx="3" />
            </g>
        </svg>
    ),
    coins: (
        <svg className="z-icon" viewBox="0 0 64 64" aria-hidden="true">
            <g fill="var(--primary-yellow)" stroke="#09141a" strokeWidth="2">
                <circle cx="32" cy="24" r="8" />
                <circle cx="24" cy="40" r="8" />
                <circle cx="40" cy="40" r="8" />
            </g>
        </svg>
    ),
    bars: (
        <svg className="z-icon" viewBox="0 0 64 64" aria-hidden="true">
            <g fill="var(--primary-yellow)" stroke="#09141a" strokeWidth="2">
                <rect x="10" y="38" width="8" height="16" rx="2" />
                <rect x="24" y="32" width="8" height="22" rx="2" />
                <rect x="38" y="26" width="8" height="28" rx="2" />
                <polygon points="54,18 50,26 58,26" />
            </g>
        </svg>
    ),
    wasteMini: (
        <svg className="z-icon" viewBox="0 0 64 64" aria-hidden="true">
            <g fill="var(--primary-yellow)" stroke="#09141a" strokeWidth="2">
                <rect x="20" y="26" width="24" height="24" rx="6" />
                <rect x="18" y="22" width="28" height="6" rx="3" />
                <circle cx="44" cy="18" r="2" fill="#09141a" />
                <circle cx="38" cy="14" r="2" fill="#09141a" />
            </g>
        </svg>
    ),
    trophy: (
        <svg className="z-icon" viewBox="0 0 64 64" aria-hidden="true">
            <g fill="var(--primary-yellow)" stroke="#09141a" strokeWidth="2">
                <rect x="24" y="18" width="16" height="16" rx="2" />
                <path d="M24 22h-8c0 8 6 10 8 10M40 22h8c0 8-6 10-8 10" fill="none" />
                <rect x="28" y="34" width="8" height="6" rx="2" />
                <rect x="22" y="40" width="20" height="6" rx="2" />
            </g>
        </svg>
    ),
};

// const CARDS: Card[] = [
//     { title: 'Total Self Stake', icon: 'stake' },
//     { title: 'Total Withdraw Self Reward', icon: 'coins' },
//     { title: 'Total Withdraw Team Reward', icon: 'bars' },
//     { title: 'Total Active Stake', icon: 'wallet' },
//     { title: 'Current Self Reward', icon: 'level' },
//     { title: 'Current Team Reward', icon: 'trophy' },
//     { title: 'New Card 1', icon: 'waste' },
//     { title: 'New Card 2', icon: 'wasteMini' },
//     { title: 'New Card 3', icon: 'stake' },
//     { title: 'New Card 4', icon: 'coins' },
//     { title: 'Current Rewards', icon: 'coins' },
// ];

interface WithdrawStaticsCardsProps {
    isLoading?: boolean;
}

const WithdrawStaticsCards: React.FC<WithdrawStaticsCardsProps> = ({
    isLoading = false
}) => {
    const cardStyle: 'neon' | 'soft' | 'split' = 'neon';

    // State for user data
    const [index6Value, setIndex6Value] = useState<string>('0.00');
    const [index7Value, setIndex7Value] = useState<string>('0.00');
    const [userTotalWSRAmount, setUserTotalWSRAmount] = useState<string>('0.00');
    const [finalReward, setFinalReward] = useState<string>('0.00');
    const [userTotalWTRAmount, setUserTotalWTRAmount] = useState<string>('0.00');
    const [teamFinalReward, setTeamFinalReward] = useState<string>('0.00');
    const [totalCurrentRewards, setTotalCurrentRewards] = useState<string>('0.00');
    const [isLoadingData, setIsLoadingData] = useState<boolean>(false);
    const [dataError, setDataError] = useState<string>('');

    // State for new cards - all initialized with consistent default values
    const [twAchievementsAmount, setTwAchievementsAmount] = useState<string>('0.00');
    const [pcAchievementsAmount, setPcAchievementsAmount] = useState<string>('0.00');
    const [twPoolAmount, setTwPoolAmount] = useState<string>('0.00');
    const [pcPoolAmount, setPcPoolAmount] = useState<string>('0.00');

    // Wagmi hooks
    const { address, isConnected } = useAccount();
    const { data: walletClient } = useWalletClient();

    // Fetch user data from community contract and reward network
    useEffect(() => {
        const fetchUserData = async () => {
            if (!isConnected || !address || !walletClient) {
                console.log('Wallet not connected or address not available');
                return;
            }

            setIsLoadingData(true);
            setDataError('');

            try {
                // Convert wallet client to ethers provider
                const provider = new BrowserProvider(walletClient);

                // Get user details from community contract
                const communityResult: unknown = await getUserDetails(provider, address);
                console.log('User details from community contract:', communityResult);

                const result = communityResult as { success?: boolean; data?: unknown[] };
                if (result.success && result.data) {
                    // Extract values from indices 6 and 7
                    const index6Wei: unknown = result.data[6]; // totalSelfDepositedAmount
                    const index7Wei: unknown = result.data[7]; // totalActiveSelfDepositedAmount

                    console.log('Raw values - Index 6:', index6Wei, 'Index 7:', index7Wei);

                    // Convert from wei to readable format
                    const index6Formatted = parseFloat(String(index6Wei)) / Math.pow(10, 18);
                    const index7Formatted = parseFloat(String(index7Wei)) / Math.pow(10, 18);

                    setIndex6Value(index6Formatted.toFixed(2));
                    setIndex7Value(index7Formatted.toFixed(2));

                    console.log('Formatted values - Index 6:', index6Formatted, 'Index 7:', index7Formatted);
                } else {
                    const community = communityResult as { error?: string };
                    console.warn('Error fetching user details:', community.error);
                    // Don't set error here, just log it and continue with other data
                }

                // Get user reward details from reward network contract
                const rewardResult: unknown = await getUserRewardDetails(provider, address);
                console.log('User reward details from reward network:', rewardResult);

                const reward = rewardResult as { success?: boolean; data?: { userTotalWSRAmount?: unknown; finalReward?: unknown } };
                if (reward.success && reward.data) {
                    const { userTotalWSRAmount: wsrAmount, finalReward: finalRewardValue } = reward.data;

                    setUserTotalWSRAmount(parseFloat(String(wsrAmount)).toFixed(2));
                    setFinalReward(parseFloat(String(finalRewardValue)).toFixed(2));

                    console.log('Reward values - userTotalWSRAmount:', wsrAmount, 'finalReward:', finalRewardValue);
                } else {
                    const reward = rewardResult as { error?: string };
                    console.error('Error fetching reward details:', reward.error);
                    // Don't set error here as community data might still be available
                }

                // Get team reward details from reward network contract
                const teamRewardResult: unknown = await getTeamRewardDetails(provider, address);
                console.log('Team reward details from reward network:', teamRewardResult);

                const teamReward = teamRewardResult as { success?: boolean; data?: { userTotalWTRAmount?: unknown; finalReward?: unknown } };
                if (teamReward.success && teamReward.data) {
                    const { userTotalWTRAmount: wtrAmount, finalReward: teamFinalRewardValue } = teamReward.data;

                    setUserTotalWTRAmount(parseFloat(String(wtrAmount)).toFixed(2));
                    setTeamFinalReward(parseFloat(String(teamFinalRewardValue)).toFixed(2));

                    console.log('Team reward values - userTotalWTRAmount:', wtrAmount, 'teamFinalReward:', teamFinalRewardValue);
                } else {
                    const teamReward = teamRewardResult as { error?: string };
                    console.error('Error fetching team reward details:', teamReward.error);
                    // Don't set error here as other data might still be available
                }

                // Get TW achievements amount from reward network contract
                const twAchievementsResult: unknown = await userTWAchievementsAmount(provider, address);
                console.log('TW achievements amount from reward network:', twAchievementsResult);

                const twAchievements = twAchievementsResult as { success?: boolean; data?: string };
                if (twAchievements.success && twAchievements.data) {
                    setTwAchievementsAmount(parseFloat(twAchievements.data).toFixed(2));
                    console.log('TW achievements amount:', twAchievements.data);
                } else {
                    const twAchievements = twAchievementsResult as { error?: string };
                    console.error('Error fetching TW achievements amount:', twAchievements.error);
                    // Don't set error here as other data might still be available
                }

                // Get PC achievements amount from reward network contract
                const pcAchievementsResult: unknown = await userPCAchievementsAmount(provider, address);
                console.log('PC achievements amount from reward network:', pcAchievementsResult);

                const pcAchievements = pcAchievementsResult as { success?: boolean; data?: string };
                if (pcAchievements.success && pcAchievements.data) {
                    setPcAchievementsAmount(parseFloat(pcAchievements.data).toFixed(2));
                    console.log('PC achievements amount:', pcAchievements.data);
                } else {
                    const pcAchievements = pcAchievementsResult as { error?: string };
                    console.error('Error fetching PC achievements amount:', pcAchievements.error);
                    // Don't set error here as other data might still be available
                }

                // Get TW pool amount from reward network contract
                const twPoolResult: unknown = await userTWPoolAmount(provider, address);
                console.log('TW pool amount from reward network:', twPoolResult);

                const twPool = twPoolResult as { success?: boolean; data?: string };
                if (twPool.success && twPool.data) {
                    setTwPoolAmount(parseFloat(twPool.data).toFixed(2));
                    console.log('TW pool amount:', twPool.data);
                } else {
                    const twPool = twPoolResult as { error?: string };
                    console.error('Error fetching TW pool amount:', twPool.error);
                    // Don't set error here as other data might still be available
                }

                // Get PC pool amount from reward network contract
                const pcPoolResult: unknown = await userPCPoolAmount(provider, address);
                console.log('PC pool amount from reward network:', pcPoolResult);

                const pcPool = pcPoolResult as { success?: boolean; data?: string };
                if (pcPool.success && pcPool.data) {
                    setPcPoolAmount(parseFloat(pcPool.data).toFixed(2));
                    console.log('PC pool amount:', pcPool.data);
                } else {
                    const pcPool = pcPoolResult as { error?: string };
                    console.error('Error fetching PC pool amount:', pcPool.error);
                    // Don't set error here as other data might still be available
                }

            } catch (error: unknown) {
                console.error('Error in fetchUserData:', error);
                // Only set error if it's a critical error, not contract call failures
                const err = error as { message?: string };
                if (err.message && err.message.includes('Provider is required')) {
                    setDataError('Please connect your wallet to view data');
                } else {
                    console.warn('Non-critical error in fetchUserData, continuing with available data');
                }
            } finally {
                setIsLoadingData(false);
            }
        };

        fetchUserData();
    }, [isConnected, address, walletClient]);

    // Calculate total current rewards whenever individual rewards change
    useEffect(() => {
        const finalRewardNum = parseFloat(finalReward) || 0;
        const teamFinalRewardNum = parseFloat(teamFinalReward) || 0;
        const pcAchievementsNum = parseFloat(pcAchievementsAmount) || 0;
        const pcPoolNum = parseFloat(pcPoolAmount) || 0;
        const total = finalRewardNum + teamFinalRewardNum + pcAchievementsNum + pcPoolNum;
        setTotalCurrentRewards(total.toFixed(2));
    }, [finalReward, teamFinalReward, pcAchievementsAmount, pcPoolAmount]);

    // Listen for withdraw completed event to refresh all data
    useEffect(() => {
        const handleWithdrawCompleted = async () => {
            console.log('🔄 Withdraw completed event received, refreshing all withdraw data...');

            if (isConnected && address && walletClient) {
                setIsLoadingData(true);
                setDataError('');

                try {
                    const provider = new BrowserProvider(walletClient);

                    // Refresh all data after withdraw
                    console.log('📊 Refreshing withdraw statistics after withdraw completion...');

                    // 1. Refresh user details
                    const userDetailsResult = await getUserDetails(provider, address);
                    if (userDetailsResult.success && userDetailsResult.data) {
                        const data = userDetailsResult.data;
                        setIndex6Value(parseFloat(ethers.formatEther(data[6])).toFixed(2));
                        setIndex7Value(parseFloat(ethers.formatEther(data[7])).toFixed(2));
                        console.log('✅ User details refreshed after withdraw completion');
                    }

                    // 2. Refresh reward details
                    const rewardResult = await getUserRewardDetails(provider, address);
                    if (rewardResult.success && rewardResult.data) {
                        const data = rewardResult.data;
                        setUserTotalWSRAmount(parseFloat(ethers.formatEther(data.userTotalWSRAmount)).toFixed(4));
                        setFinalReward(parseFloat(ethers.formatEther(data.finalReward)).toFixed(4));
                        console.log('✅ Reward details refreshed after withdraw completion');
                    }

                    // 3. Refresh team reward details
                    const teamRewardResult = await getTeamRewardDetails(provider, address);
                    if (teamRewardResult.success && teamRewardResult.data) {
                        const data = teamRewardResult.data;
                        setTeamFinalReward(parseFloat(ethers.formatEther(data.finalReward)).toFixed(4));
                        console.log('✅ Team reward details refreshed after withdraw completion');
                    }

                    // 4. Refresh achievement amounts
                    const twAchievementsResult = await userTWAchievementsAmount(provider, address);
                    if (twAchievementsResult.success && twAchievementsResult.data) {
                        setTwAchievementsAmount(twAchievementsResult.data);
                        console.log('✅ TW achievements amount refreshed after withdraw completion');
                    }

                    const pcAchievementsResult = await userPCAchievementsAmount(provider, address);
                    if (pcAchievementsResult.success && pcAchievementsResult.data) {
                        setPcAchievementsAmount(pcAchievementsResult.data);
                        console.log('✅ PC achievements amount refreshed after withdraw completion');
                    }

                    // 5. Refresh pool amounts
                    const twPoolResult = await userTWPoolAmount(provider, address);
                    if (twPoolResult.success && twPoolResult.data) {
                        setTwPoolAmount(twPoolResult.data);
                        console.log('✅ TW pool amount refreshed after withdraw completion');
                    }

                    const pcPoolResult = await userPCPoolAmount(provider, address);
                    if (pcPoolResult.success && pcPoolResult.data) {
                        setPcPoolAmount(pcPoolResult.data);
                        console.log('✅ PC pool amount refreshed after withdraw completion');
                    }

                    console.log('✅ All withdraw statistics refreshed successfully after withdraw completion!');

                } catch (error) {
                    console.error('❌ Error refreshing withdraw statistics after withdraw:', error);
                } finally {
                    setIsLoadingData(false);
                }
            }
        };

        window.addEventListener('withdrawCompleted', handleWithdrawCompleted);

        return () => {
            window.removeEventListener('withdrawCompleted', handleWithdrawCompleted);
        };
    }, [isConnected, address, walletClient]);

    return (
        <section className="staking-overview-section py-5 position-relative">
            <div className="container-fluid">
                {/* Title */}
                <div className="text-center mb-4">
                    <h2 className="text-yellow fw-bold display-5" style={{
                        textShadow: '2px 2px 4px rgba(254, 230, 0, 0.3)',
                        letterSpacing: '2px'
                    }}>
                        WITHDRAW OVERVIEW
                    </h2>
                </div>

                {/* 10 Cards - 2 per row */}
                <div className="row justify-content-center g-4 mb-4">
                    {/* Total Self Stake Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['stake']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{index6Value} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Total Self Stake</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Total Active Stake Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['wallet']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{index7Value} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Total Active Stake</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Total Withdraw Self Reward Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['coins']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{userTotalWSRAmount} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Total Withdraw Self Reward</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Current Self Reward Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['level']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{finalReward} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Current Self Reward</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Total Withdraw Team Reward Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['bars']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{userTotalWTRAmount} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Total Withdraw Team Reward</div>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* Current Team Reward Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['trophy']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{teamFinalReward} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Current Team Reward</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* TW Achievements Amount Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['waste']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{twAchievementsAmount} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Total Withdraw Achievements Reward</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PC Achievements Amount Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['wasteMini']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{pcAchievementsAmount} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Current Achievements Reward</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* TW Pool Amount Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['stake']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{twPoolAmount} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Total Withdraw Pool Reward</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PC Pool Amount Card */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['coins']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{pcPoolAmount} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Current Pool Reward</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Center Card - Current Rewards */}
                <div className="row justify-content-center">
                    <div className="col-12 col-md-6 col-lg-4">
                        <div className={`z-card z-card--${cardStyle} h-100 yellow-card center-highlight ${isLoading || isLoadingData ? 'loading' : ''}`}>
                            <div className="z-card-ambient" aria-hidden="true" />
                            <div className="z-card-body d-flex align-items-center">
                                <div className="icon-container me-3">
                                    <div className="z-badge">
                                        {ICON['coins']}
                                    </div>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="main-value">
                                        {isLoadingData ? (
                                            <div className="spinner-border spinner-border-sm text-dark" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        ) : dataError ? (
                                            <span className="text-danger">Error</span>
                                        ) : (
                                            <span className="value-text">{totalCurrentRewards} ZYLO</span>
                                        )}
                                    </div>
                                    <div className="value-label">Current Rewards</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WithdrawStaticsCards;
