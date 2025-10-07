'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { FaCircle } from 'react-icons/fa';
import Image from 'next/image';
import { joinCommunityWithReferral, getUserDetails } from '@/blockchain/instances/communityInstance';
import { useAccount, useWalletClient } from 'wagmi';
import { useAppKit } from '@reown/appkit/react';
import { useSearchParams } from 'next/navigation';
import LevelTeamDetailsTable from './LevelTeamDetailsTable';
import '../home.css';
import './register.css';

const RegisterPage: React.FC = () => {
    const [referralAddress, setReferralAddress] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); // 'success', 'error', 'warning'
    const [referralLink, setReferralLink] = useState('');
    const [isAlreadyRegistered, setIsAlreadyRegistered] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);
    const [messageFadeOut, setMessageFadeOut] = useState(false);
    const [showWalletMessage, setShowWalletMessage] = useState(true);
    const [walletMessageFadeOut, setWalletMessageFadeOut] = useState(false);
    const [isReferralFromURL, setIsReferralFromURL] = useState(false);
    const [isCheckingReferral, setIsCheckingReferral] = useState(true);

    // Wagmi hooks
    const { address, isConnected } = useAccount();
    const { data: walletClient } = useWalletClient();
    const { open } = useAppKit();
    const searchParams = useSearchParams();

    // Immediate check for referral address on component mount
    useEffect(() => {
        const checkForReferralAddress = () => {
            // Check URL search params first
            const urlParams = new URLSearchParams(window.location.search);
            const refFromQuery = urlParams.get('ref');

            // Check pathname as fallback
            const currentPath = window.location.pathname;
            const pathMatch = currentPath.match(/^\/register\/(0x[a-fA-F0-9]{40})$/);

            let referralAddress = null;

            if (refFromQuery && refFromQuery.length === 42 && refFromQuery.startsWith('0x')) {
                referralAddress = refFromQuery;
                console.log('Found referral address in query params:', referralAddress);
            } else if (pathMatch) {
                referralAddress = pathMatch[1];
                console.log('Found referral address in path:', referralAddress);
            }

            if (referralAddress) {
                console.log('Setting referral address immediately:', referralAddress);
                setReferralAddress(referralAddress);
                setIsReferralFromURL(true);
            }

            // Mark checking as complete
            setIsCheckingReferral(false);
        };

        // Run immediately
        checkForReferralAddress();

        // Run multiple times to catch any timing issues
        const timeoutId1 = setTimeout(checkForReferralAddress, 100);
        const timeoutId2 = setTimeout(checkForReferralAddress, 300);
        const timeoutId3 = setTimeout(checkForReferralAddress, 500);

        return () => {
            clearTimeout(timeoutId1);
            clearTimeout(timeoutId2);
            clearTimeout(timeoutId3);
        };
    }, []); // Run only once on mount

    // Handle referral address from URL parameters
    useEffect(() => {
        const refAddress = searchParams.get('ref');
        console.log('URL search params:', searchParams.toString());
        console.log('Ref address from URL:', refAddress);
        console.log('Current URL:', window.location.href);

        if (refAddress && refAddress.length === 42 && refAddress.startsWith('0x')) {
            console.log('Setting referral address from query param:', refAddress);
            setReferralAddress(refAddress);
            setIsReferralFromURL(true);
        } else {
            // Check if we're on a direct referral URL (fallback)
            const currentPath = window.location.pathname;
            console.log('Current path:', currentPath);

            // Check if path matches /register/[address] pattern
            const pathMatch = currentPath.match(/^\/register\/(0x[a-fA-F0-9]{40})$/);
            if (pathMatch) {
                const addressFromPath = pathMatch[1];
                console.log('Found address in path:', addressFromPath);
                setReferralAddress(addressFromPath);
                setIsReferralFromURL(true);
            }
        }
    }, [searchParams]);

    // Additional useEffect to handle URL changes
    useEffect(() => {
        const handleUrlChange = () => {
            const urlParams = new URLSearchParams(window.location.search);
            const refAddress = urlParams.get('ref');
            console.log('URL change detected, ref address:', refAddress);

            if (refAddress && refAddress.length === 42 && refAddress.startsWith('0x')) {
                console.log('Setting referral address on URL change:', refAddress);
                setReferralAddress(refAddress);
                setIsReferralFromURL(true);
            }
        };

        // Check immediately
        handleUrlChange();

        // Listen for URL changes
        window.addEventListener('popstate', handleUrlChange);

        return () => {
            window.removeEventListener('popstate', handleUrlChange);
        };
    }, []);

    // Reset UI when wallet disconnects
    useEffect(() => {
        if (!isConnected) {
            console.log('Wallet disconnected - resetting UI');
            // Reset all states when wallet disconnects
            setMessage('');
            setMessageType('');
            setReferralLink('');
            setIsAlreadyRegistered(false);
            setMessageFadeOut(false);
            setShowWalletMessage(true);
            setWalletMessageFadeOut(false);
            setCopySuccess(false);
            setReferralAddress(''); // Clear the referral address input
            setIsReferralFromURL(false);
            setIsCheckingReferral(false);
        }
    }, [isConnected]);

    // Reset UI when address changes (even if wallet is still connected)
    useEffect(() => {
        if (isConnected && address) {
            console.log('Address changed to:', address, '- resetting UI');
            // Reset all states when address changes
            setMessage('');
            setMessageType('');
            setReferralLink('');
            setIsAlreadyRegistered(false);
            setMessageFadeOut(false);
            setWalletMessageFadeOut(false);
            setCopySuccess(false);
            setReferralAddress('');
            setIsReferralFromURL(false);
        }
    }, [address, isConnected]);

    // Auto-check user registration status when wallet connects
    useEffect(() => {
        const checkUserRegistration = async () => {
            if (isConnected && address && walletClient) {
                console.log('Checking registration for new address:', address);
                // Reset all relevant states to ensure a clean UI before checking registration
                setMessage('');
                setMessageType('');
                setReferralLink('');
                setIsAlreadyRegistered(false);
                setMessageFadeOut(false);
                setWalletMessageFadeOut(false);
                setCopySuccess(false);
                setReferralAddress(''); // Clear the referral address input
                setShowWalletMessage(false);
                try {
                    // Convert wallet client to ethers provider
                    const { BrowserProvider } = await import('ethers');
                    const provider = new BrowserProvider(walletClient);

                    // Check if user is already registered
                    const userDetailsResult = await getUserDetails(provider, address);

                    if (userDetailsResult.success && userDetailsResult.data) {
                        const userDetails = userDetailsResult.data;
                        const inviterAddress = userDetails[0]; // First index is inviter address
                        console.log("inviterAddress", inviterAddress);

                        // Check if inviter address is not zero address (means user is already registered)
                        if (inviterAddress && inviterAddress !== '0x0000000000000000000000000000000000000000') {
                            setMessage('You are already registered in the community!');
                            setMessageType('warning');
                            setIsAlreadyRegistered(true);

                            // Generate referral link for the user
                            const currentReferralLink = `http://localhost:3000/register/${address}`;
                            setReferralLink(currentReferralLink);

                            // Auto-hide message after 10 seconds with fade-out animation
                            setTimeout(() => {
                                setMessageFadeOut(true);
                                setTimeout(() => {
                                    setMessage('');
                                    setMessageType('');
                                    setMessageFadeOut(false);
                                }, 500); // Wait for fade animation to complete
                            }, 10000);
                        }
                    }
                } catch (error) {
                    console.error("Error checking user registration:", error);
                }
            }
        };

        checkUserRegistration();
    }, [isConnected, address, walletClient]);

    // Auto-hide wallet required message after 10 seconds with fade-out animation
    useEffect(() => {
        if (!isConnected && showWalletMessage) {
            const timer = setTimeout(() => {
                setWalletMessageFadeOut(true);
                setTimeout(() => {
                    setShowWalletMessage(false);
                    setWalletMessageFadeOut(false);
                }, 500); // Wait for fade animation to complete
            }, 10000);

            return () => clearTimeout(timer);
        }
    }, [isConnected, showWalletMessage]);

    // Connect wallet function
    const handleConnectWallet = async () => {
        try {
            console.log('Opening wallet connection modal...');
            console.log('Open function available:', !!open);

            if (!open) {
                console.error('Open function is not available');
                setMessage('Wallet connection is not available. Please refresh the page.');
                setMessageType('error');
                return;
            }

            // Try to open the wallet connection modal
            await open({ view: "Connect" });
            console.log('Wallet connection modal opened successfully');
        } catch (error) {
            console.error('Error opening wallet connection:', error);
            setMessage('Failed to open wallet connection. Please try again.');
            setMessageType('error');

            // Auto-hide error message after 5 seconds
            setTimeout(() => {
                setMessage('');
                setMessageType('');
            }, 5000);
        }
    };

    // Copy referral link to clipboard
    const handleCopyLink = async (): Promise<void> => {
        try {
            await navigator.clipboard.writeText(referralLink);
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000); // Hide success message after 2 seconds
        } catch (error) {
            console.error('Failed to copy link:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        setMessageType('');
        setReferralLink('');
        setIsAlreadyRegistered(false);
        setMessageFadeOut(false);
        setShowWalletMessage(false);
        setWalletMessageFadeOut(false);

        try {
            if (!isConnected || !address) {
                setMessage('Please connect your wallet first');
                setMessageType('error');
                return;
            }

            if (!referralAddress.trim()) {
                setMessage('Referral address is required to join the community');
                setMessageType('error');
                return;
            }

            if (!walletClient) {
                setMessage('Unable to get wallet client');
                setMessageType('error');
                return;
            }

            // Convert wallet client to ethers provider
            const { BrowserProvider } = await import('ethers');
            const provider = new BrowserProvider(walletClient);

            // Check if user is already registered
            const userDetailsResult = await getUserDetails(provider, address);

            if (userDetailsResult.success && userDetailsResult.data) {
                const userDetails = userDetailsResult.data;
                const inviterAddress = userDetails[0]; // First index is inviter address
                console.log("inviterAddress", inviterAddress);

                // Check if inviter address is not zero address (means user is already registered)
                if (inviterAddress && inviterAddress !== '0x0000000000000000000000000000000000000000') {
                    setMessage('You are already registered in the community!');
                    setMessageType('warning');
                    setIsAlreadyRegistered(true);

                    // Generate referral link for the user
                    const currentReferralLink = `http://localhost:3000/register/${address}`;
                    setReferralLink(currentReferralLink);

                    // Auto-hide message after 10 seconds with fade-out animation
                    setTimeout(() => {
                        setMessageFadeOut(true);
                        setTimeout(() => {
                            setMessage('');
                            setMessageType('');
                            setMessageFadeOut(false);
                        }, 500); // Wait for fade animation to complete
                    }, 10000);
                    return;
                }
            }

            // If not registered, proceed with joining
            const signer = await provider.getSigner();

            // Join with referral address (required)
            const result = await joinCommunityWithReferral(signer, referralAddress);

            if (result.success) {
                setMessage('Successfully joined community! Your referral link is ready.');
                setMessageType('success');
                setReferralAddress(''); // Clear form

                // Generate referral link for the user
                const currentReferralLink = `http://localhost:3000/register/${address}`;
                setReferralLink(currentReferralLink);
            } else {
                setMessage(`Error: ${result.error}`);
                setMessageType('error');
            }
        } catch (error: unknown) {
            const err = error as { message?: string };
            setMessage(`Error: ${err?.message || 'Unknown error'}`);
            setMessageType('error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Header />

            {/* Background Pattern */}
            <div className="register-background">
                {/* Animated dots pattern */}
                <div className="animated-dot-1"></div>
                <div className="animated-dot-2"></div>
                <div className="animated-dot-3"></div>

                {/* Left Blue Lines */}
                <div className="position-absolute" style={{
                    left: "-10%",
                    top: "10%",
                    zIndex: '0',
                    opacity: '0.8'
                }}>
                    <Image
                        src="/assets/secure/blue lines bg design.svg"
                        alt="Left Blue Lines"
                        width={800}
                        height={600}
                    />
                </div>

                {/* Right Blue Lines */}
                <div className="position-absolute" style={{
                    right: "-5%",
                    top: "5%",
                    zIndex: '0',
                    opacity: '0.8'
                }}>
                    <Image
                        src="/assets/hero-bg.svg"
                        alt="Right Blue Lines"
                        width={800}
                        height={800}
                    />
                </div>
            </div>

            <main className="register-main">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-6 col-md-8">
                            <div className="text-center mb-5 position-relative">
                                <div className="position-absolute" style={{
                                    left: '-120px',
                                    top: '-135px',
                                    zIndex: '0'
                                }}>
                                    <Image
                                        src="/assets/secure/Circle bg.svg"
                                        alt="Circle Background"
                                        width={388}
                                        height={358}
                                    />
                                </div>
                                <h1 className="text-white fw-bold display-4 mb-4 position-relative" style={{ zIndex: 1 }}>
                                    Sign up for a free account
                                    {/* <div className="title-glow"></div> */}
                                </h1>
                            </div>

                            <div className="card border-0 register-card">
                                <div className="card-body p-5">
                                    {!isConnected && showWalletMessage && (
                                        <div className={`alert alert-warning mb-4 ${walletMessageFadeOut ? 'fade-out' : ''}`}>
                                            <strong>Wallet Required:</strong> Please connect your wallet using the button in the header to continue.
                                        </div>
                                    )}

                                    {/* Message above the form */}
                                    {message && (
                                        <div className={`alert ${messageType === 'success' ? 'alert-success' : messageType === 'warning' ? 'alert-warning' : 'alert-danger'} mb-4 ${messageFadeOut ? 'fade-out' : ''}`}>
                                            {message}
                                        </div>
                                    )}

                                    {!isAlreadyRegistered ? (
                                        <form onSubmit={handleSubmit}>
                                            <div className="mb-4">
                                                <label className="form-label text-yellow fw-bold mb-3">Referral Address *</label>
                                                <div className="position-relative">
                                                    <input
                                                        type="text"
                                                        className={`form-control register-input ${isReferralFromURL ? 'border-success' : ''}`}
                                                        placeholder={isReferralFromURL ? "Referral address from link" : "Enter referral address (required)"}
                                                        value={referralAddress}
                                                        onChange={(e) => setReferralAddress(e.target.value)}
                                                        required
                                                    />
                                                    <FaCircle className="position-absolute top-50 end-0 translate-middle-y me-3 referral-dot" />
                                                </div>
                                                <small className="text-white mt-2 d-block">
                                                    Referral address is required to join the Zillow Vortex community
                                                </small>
                                                {isReferralFromURL && (
                                                    <small className="text-success mt-2 d-block">
                                                        {/* ✅ Referral address pre-filled from link: {referralAddress} */}
                                                    </small>
                                                )}
                                                {/* Debug info */}
                                                {process.env.NODE_ENV === 'development' && (
                                                    <small className="text-info mt-1 d-block">
                                                        {/* Debug: {referralAddress || 'No address'} | From URL: {isReferralFromURL ? 'Yes' : 'No'} | Checking: {isCheckingReferral ? 'Yes' : 'No'} */}
                                                    </small>
                                                )}
                                                {isCheckingReferral && (
                                                    <small className="text-warning mt-1 d-block">
                                                        🔍 Checking for referral address...
                                                    </small>
                                                )}
                                            </div>

                                            {!isConnected ? (
                                                <button
                                                    type="button"
                                                    className="btn w-100 py-3 fw-bold fs-5 register-button"
                                                    onClick={handleConnectWallet}
                                                >
                                                    Connect Wallet
                                                </button>
                                            ) : (
                                                <button
                                                    type="submit"
                                                    className="btn w-100 py-3 fw-bold fs-5 register-button"
                                                    disabled={isLoading || !referralAddress.trim()}
                                                >
                                                    {isLoading ? 'Joining Community...' : 'Join with Referral'}
                                                </button>
                                            )}

                                            {isConnected && !referralAddress.trim() && (
                                                <small className="text-warning mt-2 d-block">
                                                    Please enter a referral address to join
                                                </small>
                                            )}

                                            {!isConnected && (
                                                <small className="text-info mt-2 d-block">
                                                    Connect your wallet to join the community
                                                </small>
                                            )}
                                        </form>
                                    ) : (
                                        /* Show only referral link for registered users */
                                        <div className="referral-link-container">
                                            <h6 className="text-yellow fw-bold mb-3">Your Referral Link:</h6>
                                            <div className="d-flex align-items-center gap-2">
                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm referral-link-input"
                                                    value={referralLink}
                                                    readOnly
                                                />
                                                <button
                                                    type="button"
                                                    className={`btn copy-button btn-sm ${copySuccess ? 'copied' : ''}`}
                                                    onClick={handleCopyLink}
                                                >
                                                    {copySuccess ? 'Copied!' : 'Copy'}
                                                </button>
                                            </div>
                                            <small className="text-success mt-2 d-block">
                                                {copySuccess ? 'Link copied to clipboard!' : 'Share this link to invite others to join the community'}
                                            </small>
                                        </div>
                                    )}

                                    {/* Level Team Details Table Section - Only show for registered users */}
                                    {isAlreadyRegistered && (
                                        <section className="py-5" style={{ background: 'var(--dark-bg)' }}>
                                            <div className="container">
                                                <div className="row">
                                                    <div className="col-12">
                                                        <LevelTeamDetailsTable />
                                                    </div>
                                                </div>
                                            </div>
                                        </section>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main >



            <Footer />


        </>
    );
};

export default RegisterPage; 
