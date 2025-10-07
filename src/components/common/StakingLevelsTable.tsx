'use client';

import React, { useState, useMemo } from 'react';
import './StakingLevelsTable.css';

interface StakingLevel {
    id: number;
    level: string;
    requiredStake: string;
    reward: string;
    stakeTime?: string;
    status: 'active' | 'inactive' | 'locked';
}

interface StakingLevelsTableProps {
    levels: StakingLevel[];
    onLevelSelect?: (level: StakingLevel) => void;
    selectedLevel?: number;
    showActions?: boolean;
    className?: string;
    itemsPerPage?: number;
    isLoading?: boolean;
}

const StakingLevelsTable: React.FC<StakingLevelsTableProps> = ({
    levels,
    onLevelSelect,
    selectedLevel,
    showActions = true, // eslint-disable-line @typescript-eslint/no-unused-vars
    className = '',
    itemsPerPage = 5,
    isLoading = false
}) => {
    const [currentPage, setCurrentPage] = useState(1);

    // Reverse the levels array to show latest first
    const reversedLevels = useMemo(() => {
        return [...levels].reverse();
    }, [levels]);

    // Calculate pagination
    const totalPages = Math.ceil(reversedLevels.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentLevels = reversedLevels.slice(startIndex, endIndex);

    // Debug logging
    console.log('Pagination Debug:', {
        totalLevels: levels.length,
        reversedLevels: reversedLevels.length,
        itemsPerPage,
        totalPages,
        currentPage,
        startIndex,
        endIndex,
        currentLevels: currentLevels.length
    });

    // Reset to first page when levels change
    React.useEffect(() => {
        setCurrentPage(1);
    }, [levels]);

    const goToPage = (page: number) => {
        setCurrentPage(page);
    };

    const goToPreviousPage = () => {
        setCurrentPage(prev => Math.max(prev - 1, 1));
    };

    const goToNextPage = () => {
        setCurrentPage(prev => Math.min(prev + 1, totalPages));
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active':
                return <span className="status-badge status-active">Active</span>;
            case 'inactive':
                return <span className="status-badge status-inactive">Inactive</span>;
            case 'locked':
                return <span className="status-badge status-locked">Locked</span>;
            default:
                return <span className="status-badge status-inactive">Inactive</span>;
        }
    };

    const handleLevelClick = (level: StakingLevel) => {
        if (onLevelSelect && level.status === 'active') {
            onLevelSelect(level);
        }
    };

    return (
        <div className={`staking-levels-table ${className}`}>
            <div className="table-container">
                <div className="table-header">
                    <h3 className="table-title">STAKING DETAILS</h3>
                </div>

                <div className="table-wrapper">
                    <table className="levels-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Stake Amount</th>
                                {/* <th>Reward</th> */}
                                <th>Stake Time</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan={6} className="loading-cell">
                                        <div className="loading-spinner">
                                            <div className="spinner"></div>
                                            <span>Loading stakes...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : currentLevels.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="empty-cell">
                                        <div className="empty-state">
                                            <span>No stakes found. Connect your wallet to view your staking history.</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                currentLevels.map((level) => (
                                    <tr
                                        key={level.id}
                                        className={`table-row ${selectedLevel === level.id ? 'selected' : ''} ${level.status === 'active' ? 'clickable' : 'disabled'}`}
                                        onClick={() => handleLevelClick(level)}
                                    >
                                        <td className="level-cell">
                                            <div className="level-info">
                                                <span className="level-number">{level.level}</span>
                                            </div>
                                        </td>
                                        <td className="stake-cell">
                                            <span className="stake-amount">{level.requiredStake} <span style={{ color: '#FEE739' }}>ZYLO</span></span>
                                        </td>
                                        {/* <td className="reward-cell">
                                            <span className="reward-amount">{level.reward} <span style={{ color: '#FEE739' }}>ZYLO</span></span>
                                        </td> */}
                                        <td className="stake-time-cell">
                                            <span className="stake-time-text">{level.stakeTime || 'N/A'}</span>
                                        </td>
                                        <td className="status-cell">
                                            {getStatusBadge(level.status)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls */}
                {reversedLevels.length > 0 && (
                    <div className="pagination-container">
                        <div className="pagination-info">
                            Showing {startIndex + 1}-{Math.min(endIndex, reversedLevels.length)} of {reversedLevels.length} stakes
                        </div>
                        <div className="pagination-controls">
                            <button
                                className="pagination-btn"
                                onClick={goToPreviousPage}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>

                            <div className="pagination-numbers">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <button
                                        key={page}
                                        className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                                        onClick={() => goToPage(page)}
                                    >
                                        {page}
                                    </button>
                                ))}
                            </div>

                            <button
                                className="pagination-btn"
                                onClick={goToNextPage}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StakingLevelsTable;