"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Slider, { Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useLevelUnlockStatus } from "@/hooks/useLevelUnlockStatus";
import './level.css'

type Level = {
    id: number;                 // 1..10
    name: string;
    selfHold: string;
    directReward: string;
    directReferrals: string;
    progress?: number;          // 0–100 for the user
    cta?: string;
};

// You can pass your own list + current level in props.
// If you don’t, these defaults will render.directReferrals
const DEFAULT_LEVELS: Level[] = [
    { id: 1, name: "Novice", selfHold: "50 ZYLO", directReferrals: "1", directReward: "15%", progress: 40, },
    { id: 2, name: "Scout", selfHold: "200 ZYLO", directReferrals: "3", directReward: "12%", progress: 15 },
    { id: 3, name: "Seeker", selfHold: "500 ZYLO", directReferrals: "5", directReward: "10%", progress: 65 },
    { id: 4, name: "Ranger", selfHold: "700 ZYLO", directReferrals: "7", directReward: "8%", progress: 30 },
    { id: 5, name: "Guardian", selfHold: "900 ZYLO", directReferrals: "10", directReward: "5%", progress: 10 },
    { id: 6, name: "Warden", selfHold: "1,000 ZYLO", directReferrals: "13", directReward: "3%", progress: 0 },
    { id: 7, name: "Champion", selfHold: "1,200 ZYLO", directReferrals: "15", directReward: "2%", progress: 0 },
    { id: 8, name: "Overseer", selfHold: "1,500 ZYLO", directReferrals: "17", directReward: "2%", progress: 0 },
    { id: 9, name: "Mythic", selfHold: "1,700 ZYLO", directReferrals: "20", directReward: "2%", progress: 0 },
    { id: 10, name: "Vortex Elite", selfHold: "2,500 ZYLO", directReferrals: "30", directReward: "5%", progress: 0 },
];

type Props = {
    levels?: Level[];
    /** 1-based id of user’s current level; centers on it */
    currentLevelId?: number; // e.g., 3
};

const Arrow = ({ dir, onClick }: { dir: "prev" | "next"; onClick?: () => void }) => (
    <button
        type="button"
        aria-label={dir === "next" ? "Next" : "Previous"}
        onClick={onClick}
        className={`slick-arrow-pill ${dir}`}
        style={{ cursor: "pointer" }} // ensures pointer stays clickable
    >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
                d={dir === "next" ? "M8 4l8 8-8 8" : "M16 4l-8 8 8 8"} // flipped path for prev
                stroke="black"
                strokeWidth="2.5"

                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    </button>
);


export default function LevelCardsCarousel({ levels, currentLevelId = 3 }: Props) {
    const data = levels ?? DEFAULT_LEVELS;
    const router = useRouter();

    // Get unlock status from contract
    const { isLevelUnlocked } = useLevelUnlockStatus();

    // 0-based index for slick - always start from Level 1
    const initialSlide = useMemo(() => {
        return 0; // Always start from the first card (Level 1)
    }, []);

    const settings: Settings = {
        dots: true,
        infinite: true,              // <— fixes the "starts from right" look with centerMode
        speed: 450,
        swipeToSlide: true,
        centerMode: true,
        centerPadding: "80px",
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide,
        nextArrow: <Arrow dir="next" />,
        prevArrow: <Arrow dir="prev" />,
        responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 3, centerPadding: "56px" } },
            { breakpoint: 992, settings: { slidesToShow: 2, centerPadding: "48px" } },
            { breakpoint: 768, settings: { slidesToShow: 1, centerMode: false } }, // flush-left on small
        ],
    };

    return (
        <section className="py-5">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 mb-4">
                        <div className="text-start">
                            <h1
                                className="text-yellow fw-bold display-4 mb-4"
                                style={{
                                    textShadow: '2px 2px 4px rgba(254, 230, 0, 0.3)',
                                    letterSpacing: '2px'
                                }}
                            >
                                LEVEL DETAILS
                            </h1>
                            <p
                                className="text-white fs-5"
                                style={{
                                    // lineHeight: '1.8',
                                    // maxWidth: '500px'
                                }}
                            >
                                Don&apos;t miss out on the opportunity to maximize your earning potential with our multi-level referral program! Join today and start earning unlimited rewards by sharing our platform with others. With up to 15 levels of referral rewards available and triple rewards for each account, there&apos;s never been a better time to join our community and start earning passive income. Sign up now and unlock the power of unlimited referral rewards!
                            </p>
                        </div>
                    </div>

                    <div className="col-lg-6 text-lg-end text-center mb-3">
                        <Image
                            src="/assets/levels/level.png"
                            alt="Levels graphic"
                            width={420}
                            height={160}
                            style={{ height: 'auto', maxWidth: '100%' }}
                        />
                    </div>

                </div>
                {/* <div className="d-flex gap-2">
                    <button className="btn btn-yellow glow-yellow">How it works</button>
                    <button className="btn btn-green glow-green">View my status</button>
                </div> */}
                <Slider {...settings} className="levels-slider">
                    {data.map((lvl) => {
                        const isCurrent = lvl.id === currentLevelId;
                        // Use actual contract unlock status instead of hardcoded logic
                        const isLocked = !isLevelUnlocked(lvl.id);
                        return (
                            <div key={lvl.id} className="px-2 mt-5">

                                <article className={`level-card-pro h-100 ${isLocked ? "locked" : ""} ${isCurrent ? "current" : ""}`}>
                                    <header className="d-flex align-items-center mt-2 justify-content-between">
                                        <span className="badge level-badge">Level {lvl.id}</span>
                                        <div className="level-coin"><span>V</span></div>
                                    </header>

                                    <h5 className="mt-3 mb-2 fw-bold level-title">{lvl.name}</h5>
                                    {/* Debug unlock status */}
                                    {process.env.NODE_ENV === 'development' && (
                                        <div className="mb-2">
                                            <small className={`${isLevelUnlocked(lvl.id) ? 'text-green' : 'text-red'}`}>
                                                Level: {isLevelUnlocked(lvl.id) ? 'Unlocked' : 'Locked'}
                                            </small>
                                        </div>
                                    )}
                                    <p className="mb-3 level-sub">
                                        Self-Stake Requirement:&nbsp;
                                        <span className="text-yellow fw-semibold">{lvl.selfHold}</span>
                                    </p>

                                    <div className="d-grid gap-2 mb-3">
                                        <div className="d-flex align-items-center justify-content-between tiny-row">
                                            <span>Direct Referrals</span>
                                            <span className="fw-semibold text-yellow">{lvl.directReferrals}</span>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between tiny-row">
                                            <span>Direct Reward %</span>
                                            <span className="fw-semibold text-green">{lvl.directReward}</span>
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <div className="d-flex justify-content-between tiny-row mb-1">
                                            <span>Progress</span>
                                            <span className="fw-semibold">{(lvl.progress ?? 0)}%</span>
                                        </div>
                                        <div className="progress level-progress">
                                            <div
                                                className="progress-bar"
                                                role="progressbar"
                                                style={{ width: `${lvl.progress ?? 0}%` }}
                                                aria-valuenow={lvl.progress ?? 0}
                                                aria-valuemin={0}
                                                aria-valuemax={100}
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-auto d-grid">
                                        <button
                                            className="btn btn-green glow-green"
                                            disabled={isLocked}
                                            onClick={() => {
                                                if (!isLocked) router.push(`/levels/${lvl.id}`);
                                            }}
                                        >
                                            {isLocked ? "Locked" : (lvl.cta ?? "Level Details")}
                                        </button>
                                    </div>

                                    {/* {isCurrent && <div className="ribbon">Current&nbsp;level</div>} */}
                                </article>
                            </div>
                        );
                    })}
                </Slider>

                <p className="text-center mt-4 text-gray small">
                    Tip: invite friends to stack referral rewards up to 15 levels.
                </p>
            </div>
        </section>
    );
}
