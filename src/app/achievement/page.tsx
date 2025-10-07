'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAccount, useWalletClient } from 'wagmi';
import { BrowserProvider } from 'ethers';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { getCAchievementCR, getTAchievementCR, claimAchievement } from '@/blockchain/instances/communityInstance';
import { getCPoolCR, getTPoolCR, claimPoolRewards } from '@/blockchain/instances/allPoolInstance';
import './achievement.css';

const AchievementPage = () => {
    const { address, isConnected } = useAccount();
    const { data: walletClient } = useWalletClient();
    const [cAchievementValue, setCAchievementValue] = useState('0');
    const [tAchievementValue, setTAchievementValue] = useState('0');
    const [cPoolValue, setCPoolValue] = useState('0');
    const [tPoolValue, setTPoolValue] = useState('0');
    const [isLoading, setIsLoading] = useState(false);
    const [isClaiming, setIsClaiming] = useState(false);
    const [claimMessage, setClaimMessage] = useState('');
    const [activeTab, setActiveTab] = useState('achievement');

    const achievementData = [
        {
            level: 1,
            selfBusiness: '$5,000',
            directReferrals: 20,
            teamBusiness: '$20,000',
            rewardPercent: '15%',
            rewardType: 'One-Time (30-day payout)'
        },
        {
            level: 2,
            selfBusiness: '$10,000',
            directReferrals: 20,
            teamBusiness: '$50,000',
            rewardPercent: '15%',
            rewardType: 'One-Time (30-day payout)'
        },
        {
            level: 3,
            selfBusiness: '$15,000',
            directReferrals: 20,
            teamBusiness: '$75,000',
            rewardPercent: '15%',
            rewardType: 'One-Time (30-day payout)'
        },
        {
            level: 4,
            selfBusiness: '$30,000',
            directReferrals: 20,
            teamBusiness: '$100,000',
            rewardPercent: '15%',
            rewardType: 'One-Time (30-day payout)'
        },
        {
            level: 5,
            selfBusiness: '$50,000',
            directReferrals: 30,
            teamBusiness: '$125,000',
            rewardPercent: '20%',
            rewardType: 'One-Time (30-day payout)'
        },
        {
            level: 6,
            selfBusiness: '$75,000',
            directReferrals: 30,
            teamBusiness: '$150,000',
            rewardPercent: '20%',
            rewardType: 'One-Time (30-day payout)'
        },
        {
            level: 7,
            selfBusiness: '$100,000',
            directReferrals: 30,
            teamBusiness: '$200,000',
            rewardPercent: '20%',
            rewardType: 'One-Time (30-day payout)'
        }
    ];

    const poolData = [
        {
            no: '1',
            rankName: 'Bronze Leader',
            minBusiness: '$100,000',
            rewardDistribution: '50% received, 65% locked, 35% burn/autoship',
            notes: 'Entry-level'
        },
        {
            no: '2',
            rankName: 'Silver Champion',
            minBusiness: '$300,000',
            rewardDistribution: '50% received, 65% locked, 35% burn/autoship',
            notes: 'Mid-tier'
        },
        {
            no: '3',
            rankName: 'Gold Elite',
            minBusiness: '$500,000',
            rewardDistribution: '50% received, 65% locked, 35% burn/autoship',
            notes: 'Advanced'
        },
        {
            no: '4',
            rankName: 'Platinum Pro',
            minBusiness: '$700,000',
            rewardDistribution: '50% received, 65% locked, 35% burn/autoship',
            notes: 'High-tier'
        },
        {
            no: '5',
            rankName: 'Diamond Legend',
            minBusiness: '$1,000,000',
            rewardDistribution: '50% received, 65% locked, 35% burn/autoship',
            notes: 'Top-tier'
        }
    ];

    // Fetch Achievement data
    const fetchAchievementData = useCallback(async () => {
        if (!isConnected || !address || !walletClient) {
            setCAchievementValue('0');
            setTAchievementValue('0');
            setCPoolValue('0');
            setTPoolValue('0');
            return;
        }

        setIsLoading(true);

        try {
            const provider = new BrowserProvider(walletClient);

            // Fetch both Achievement and Pool data
            const [cAchievementResult, tAchievementResult, cPoolResult, tPoolResult] = await Promise.all([
                getCAchievementCR(provider, address),
                getTAchievementCR(provider, address),
                getCPoolCR(provider, address),
                getTPoolCR(provider, address)
            ]);

            // Handle Achievement results
            if (cAchievementResult.success) {
                setCAchievementValue(cAchievementResult.data);
            } else {
                console.error('Error fetching CAchievementCR:', cAchievementResult.error);
                setCAchievementValue('0');
            }

            if (tAchievementResult.success) {
                setTAchievementValue(tAchievementResult.data);
            } else {
                console.error('Error fetching TAchievementCR:', tAchievementResult.error);
                setTAchievementValue('0');
            }

            // Handle Pool results
            if (cPoolResult.success && cPoolResult.data) {
                setCPoolValue(cPoolResult.data);
            } else {
                console.error('Error fetching CPoolCR:', cPoolResult.error);
                setCPoolValue('0');
            }

            if (tPoolResult.success && tPoolResult.data) {
                setTPoolValue(tPoolResult.data);
            } else {
                console.error('Error fetching TPoolCR:', tPoolResult.error);
                setTPoolValue('0');
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            setCAchievementValue('0');
            setTAchievementValue('0');
            setCPoolValue('0');
            setTPoolValue('0');
        } finally {
            setIsLoading(false);
        }
    }, [isConnected, address, walletClient]);

    useEffect(() => {
        fetchAchievementData();
    }, [isConnected, address, walletClient, fetchAchievementData]);

    // Handle claim pool rewards
    const handleClaimPool = async () => {
        if (!walletClient) {
            setClaimMessage('Please connect your wallet first');
            setTimeout(() => setClaimMessage(''), 3000);
            return;
        }

        setIsClaiming(true);
        setClaimMessage('');

        try {
            setClaimMessage('Opening MetaMask...');

            const provider = new BrowserProvider(walletClient);
            const signer = await provider.getSigner();

            setClaimMessage('Please confirm the transaction in MetaMask...');
            const result = await claimPoolRewards(signer);

            if (result.success) {
                console.log('Pool claim transaction sent:', result.transactionHash);
                setClaimMessage('✅ Pool rewards claimed successfully! Transaction sent.');
                // Refresh the pool values after successful claim
                setTimeout(() => {
                    fetchAchievementData();
                }, 2000);
            } else {
                if (result.error.includes('cancelled by user') ||
                    result.error.includes('Transaction was cancelled by user')) {
                    setClaimMessage('❌ Transaction cancelled by user');
                } else {
                    console.error('Pool claim failed:', result.error);
                    setClaimMessage(`❌ Pool claim failed: ${result.error}`);
                }
            }

        } catch (error: unknown) {
            const err = error as { code?: string; message?: string };
            if (err.code === 'ACTION_REJECTED' ||
                err.message?.includes('User rejected') ||
                err.message?.includes('user rejected') ||
                err.message?.includes('User denied') ||
                err.message?.includes('ethers-user-denied') ||
                err.message?.includes('User denied transaction signature') ||
                err.message?.includes('MetaMask Tx Signature: User denied')) {
                setClaimMessage('❌ Transaction cancelled by user');
            } else {
                // Only log non-user-rejection errors
                console.error('Error claiming pool rewards:', error);
                const err = error as { message?: string };
                if (err.message?.includes('insufficient funds')) {
                    setClaimMessage('❌ Insufficient funds for transaction');
                } else if (err.message?.includes('gas')) {
                    setClaimMessage('❌ Gas estimation failed. Please try again');
                } else if (err.message?.includes('network')) {
                    setClaimMessage('❌ Network error. Please check your connection');
                } else {
                    setClaimMessage('❌ Pool transaction failed. Please try again');
                }
            }
        } finally {
            setIsClaiming(false);
            setTimeout(() => {
                setClaimMessage('');
            }, 5000);
        }
    };

    // Handle claim achievement
    const handleClaimAchievement = async () => {
        if (!walletClient) {
            setClaimMessage('Please connect your wallet first');
            setTimeout(() => setClaimMessage(''), 3000);
            return;
        }

        setIsClaiming(true);
        setClaimMessage('');

        try {
            setClaimMessage('Opening MetaMask...');

            const provider = new BrowserProvider(walletClient);
            const signer = await provider.getSigner();

            setClaimMessage('Please confirm the transaction in MetaMask...');
            const result = await claimAchievement(signer);

            if (result.success) {
                console.log('Claim transaction sent:', result.transactionHash);
                setClaimMessage('✅ Achievement rewards claimed successfully! Transaction sent.');
                // Refresh the achievement values after successful claim
                setTimeout(() => {
                    fetchAchievementData();
                }, 2000);
            } else {
                if (result.error.includes('cancelled by user') ||
                    result.error.includes('Transaction was cancelled by user')) {
                    setClaimMessage('❌ Transaction cancelled by user');
                } else {
                    console.error('Claim failed:', result.error);
                    setClaimMessage(`❌ Achievement claim failed: ${result.error}`);
                }
            }
        } catch (error: unknown) {
            const err = error as { code?: string; message?: string };
            // Handle different types of user rejection errors
            if (err.code === 'ACTION_REJECTED' ||
                err.message?.includes('User rejected') ||
                err.message?.includes('user rejected') ||
                err.message?.includes('User denied') ||
                err.message?.includes('ethers-user-denied') ||
                err.message?.includes('User denied transaction signature') ||
                err.message?.includes('MetaMask Tx Signature: User denied')) {
                setClaimMessage('❌ Transaction cancelled by user');
            } else {
                // Only log non-user-rejection errors
                console.error('Error claiming achievement:', error);
                const err = error as { message?: string };
                if (err.message?.includes('insufficient funds')) {
                    setClaimMessage('❌ Insufficient funds for transaction');
                } else if (err.message?.includes('gas')) {
                    setClaimMessage('❌ Gas estimation failed. Please try again');
                } else if (err.message?.includes('network')) {
                    setClaimMessage('❌ Network error. Please check your connection');
                } else {
                    setClaimMessage('❌ Achievement transaction failed. Please try again');
                }
            }
        } finally {
            setIsClaiming(false);
            // Clear message after 5 seconds
            setTimeout(() => {
                setClaimMessage('');
            }, 5000);
        }
    };

    return (
        <div className="min-h-screen achievement-page-bg">
            <Header />

            <main className="container py-5">
                {/* Page Header */}
                <div className="row justify-content-center mb-5">
                    <div className="col-12 text-center">
                        <h1 className="display-4 fw-bold text-white mb-3" style={{
                            background: 'linear-gradient(135deg, #FEE739 0%, #FFD700 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            textShadow: '0 4px 20px rgba(254, 231, 57, 0.3)',
                            letterSpacing: '2px',
                            paddingTop: '80px'
                        }}>
                            {activeTab === 'achievement' ? 'ACHIEVEMENT REWARDS' : 'POOL REWARDS'}
                        </h1>
                        <p className="lead text-light">
                            {activeTab === 'achievement'
                                ? 'Unlock your potential with our comprehensive achievement system'
                                : 'Participate in our staking pools for maximum rewards'
                            }
                        </p>
                    </div>
                </div>

                {/* Tab Buttons */}
                <div className="row justify-content-center mb-4">
                    <div className="col-12 text-center">
                        <div className="tab-buttons">
                            <button
                                className={`tab-button ${activeTab === 'achievement' ? 'active' : ''}`}
                                onClick={() => setActiveTab('achievement')}
                            >
                                <i className="fas fa-trophy me-2"></i>
                                Achievement
                            </button>
                            <button
                                className={`tab-button ${activeTab === 'pool' ? 'active' : ''}`}
                                onClick={() => setActiveTab('pool')}
                            >
                                <i className="fas fa-swimming-pool me-2"></i>
                                Pool
                            </button>
                        </div>
                    </div>
                </div>

                {/* Table Content */}
                <div className="row justify-content-center">
                    <div className="col-12">
                        <div className="card achievement-card">
                            <div className="card-body p-0">
                                <div className="table-responsive">
                                    {activeTab === 'achievement' ? (
                                        <table className="table table-hover mb-0">
                                            <thead className="achievement-thead">
                                                <tr>
                                                    <th className="text-center">Achievement</th>
                                                    <th className="text-center">Self Business (Stake)</th>
                                                    <th className="text-center">Direct Referrals</th>
                                                    <th className="text-center">Team Business Requirement</th>
                                                    <th className="text-center">Reward %</th>
                                                    <th className="text-center">Reward Type</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {achievementData.map((achievement) => (
                                                    <tr key={achievement.level} className="achievement-row">
                                                        <td className="text-center">
                                                            <span className="achievement-level">
                                                                {achievement.level}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className="achievement-value">
                                                                {achievement.selfBusiness}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className="achievement-value">
                                                                {achievement.directReferrals}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className="achievement-value">
                                                                {achievement.teamBusiness}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className="achievement-percent">
                                                                {achievement.rewardPercent}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className="achievement-type">
                                                                {achievement.rewardType}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    ) : (
                                        <table className="table table-hover mb-0">
                                            <thead className="achievement-thead">
                                                <tr>
                                                    <th className="text-center">#</th>
                                                    <th className="text-center">Rank Name</th>
                                                    <th className="text-center">Min Business</th>
                                                    <th className="text-center">Reward Distribution</th>
                                                    <th className="text-center">Notes</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {poolData.map((pool, index) => (
                                                    <tr key={pool.no} className="achievement-row">
                                                        <td className="text-center">
                                                            <span className="achievement-level">
                                                                {index + 1}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className="achievement-value">
                                                                {pool.rankName}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className="achievement-value">
                                                                {pool.minBusiness}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className="achievement-type">
                                                                {pool.rewardDistribution}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className="achievement-status">
                                                                {pool.notes}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cards Section - For both Achievement and Pool tabs */}
                <div className="row justify-content-center g-4 mt-5">
                    {/* Card 1 */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className="achievement-info-card">
                            <div className="card-body">
                                <div className="d-flex align-items-center">
                                    <div className="icon-container me-3">
                                        <div className="achievement-icon">
                                            {activeTab === 'achievement' ? (
                                                <i className="fas fa-trophy"></i>
                                            ) : (
                                                <i className="fas fa-swimming-pool"></i>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex-grow-1">
                                        <div className="card-value">
                                            {isLoading ? (
                                                <div className="spinner-border spinner-border-sm text-warning" role="status">
                                                    <span className="visually-hidden">Loading...</span>
                                                </div>
                                            ) : (
                                                `${parseFloat(activeTab === 'achievement' ? tAchievementValue : tPoolValue).toFixed(4)} ZYLO`
                                            )}
                                        </div>
                                        <div className="card-label">
                                            {activeTab === 'achievement'
                                                ? 'Total Claimed Achievement Reward'
                                                : 'Total Pool Rewards Claimed'
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="col-12 col-md-6 col-lg-5">
                        <div className="achievement-info-card">
                            <div className="card-body">
                                <div className="d-flex align-items-center">
                                    <div className="icon-container me-3">
                                        <div className="achievement-icon">
                                            {activeTab === 'achievement' ? (
                                                <i className="fas fa-star"></i>
                                            ) : (
                                                <i className="fas fa-coins"></i>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex-grow-1">
                                        <div className="card-value">
                                            {isLoading ? (
                                                <div className="spinner-border spinner-border-sm text-warning" role="status">
                                                    <span className="visually-hidden">Loading...</span>
                                                </div>
                                            ) : (
                                                `${parseFloat(activeTab === 'achievement' ? cAchievementValue : cPoolValue).toFixed(4)} ZYLO`
                                            )}
                                        </div>
                                        <div className="card-label">
                                            {activeTab === 'achievement'
                                                ? 'Current Achievement Reward'
                                                : 'Available Pool Rewards'
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Claim Button */}
                <div className="row justify-content-center mt-4">
                    <div className="col-12 text-center">
                        <button
                            className="claim-button"
                            onClick={activeTab === 'achievement' ? handleClaimAchievement : handleClaimPool}
                            disabled={isClaiming || !isConnected}
                        >
                            {isClaiming ? (
                                <>
                                    <div className="spinner-border spinner-border-sm me-2" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                    CLAIMING...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-gift me-2"></i>
                                    {activeTab === 'achievement' ? 'CLAIM ACHIEVEMENT REWARDS' : 'CLAIM POOL REWARDS'}
                                </>
                            )}
                        </button>
                        {claimMessage && (
                            <div className={`mt-3 ${claimMessage.includes('successfully') ? 'text-success' : 'text-danger'}`}>
                                {claimMessage}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AchievementPage;
