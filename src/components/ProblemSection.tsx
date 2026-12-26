import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import UnnamedSvg from './icons/UnnamedSvg.tsx'
import UnnamedSvg1 from './icons/UnnamedSvg1.tsx'
import DecorativeDiv from './DecorativeDiv.tsx'
import Paragraph from './Paragraph.tsx'
import Tag from './Tag.tsx'
import VideoImageLink from './VideoImageLink.tsx'
import FeatureHeading from './FeatureHeading.tsx'

// Replace each URL with a direct .mp4 video link (or a file path in /public).
// The order is left to right across the five phone reels.
const REEL_VIDEO_LINKS = [
    '/assets/WhatsApp%20Video%202026-11-26%20at%208.47.14%20PM%20(1).mp4', // Reel 1
    '/assets/WhatsApp%20Video%202026-11-26%20at%208.47.11%20PM.mp4', // Reel 2
    '/assets/video-optimized/IMG_8717.mp4', // Reel 3 (center)
    '/assets/video-optimized/IMG_8721.mp4', // Reel 4
    '/assets/WhatsApp%20Video%202026-11-26%20at%208.47.14%20PM.mp4', // Reel 5
] as const;

// Instagram page links open the matching reel; they cannot be used as <video src>.
const REEL_INSTAGRAM_LINKS = [
    'https://www.instagram.com/reel/DdtU948I_oV/?avpt=NTJsZTAwdzd0dmdp', // Eurasia
    'https://www.instagram.com/reel/DfM4xN1NGC6/?evlk=MXhxZmtzdWs2ZnduOQ==', // Ova
    'https://www.instagram.com/reel/DU46X2AkunK/?dmpr=MTMyNHlndjF5a25saQ==', // Yukti
    'https://www.instagram.com/reel/DaDdnywP21x/?cnvx=NzJlb2Q4MG10Nnlu', // After Fly
    'https://www.instagram.com/reel/Dd81vTcC7R9/?hvrq=MTlneHRnN2k0aGUxOQ==', // Shubham One Collection
] as const;


// Component

function ProblemSection() {
    return (
        <section className="problem_wrap u-section">
            <div className="u-embed-css w-embed sf-hidden">
            </div>

            <div className="problem_contain u-container">
                <div className="problem_layout">
                    <div className="problem_top_wrap">
                        <div className="tag_wrap">
                            <Tag label="THE SYSTEM" />
                        </div>

                        <div
                            data-number="25"
                            className="c-heading w-variant-701c4b6c-37cf-de59-d80d-80a1822c4994 w-richtext u-text-trim-on u-line-height-3 u-letter-spacing-tight-1 u-text-wrap-pretty u-brand-color-secondary"
                        >
                            <h2>
                                Stay visible. Or get scrolled past.
                            </h2>
                        </div>
                    </div>

                    <div className="problem_center_wrap">
                        <div className="problem_center_logo">
                            <UnnamedSvg1 />

                            <DecorativeDiv className="problem_center_logo_gradient" />
                        </div>

                        <div className="problem_phone_list_wrap">
                            <ProblemPhoneItem
                                videoSrc={REEL_VIDEO_LINKS[0]}
                                reelLink={REEL_INSTAGRAM_LINKS[0]}
                                reelName="Eurasia"
                                poster=""
                                videoClassName="u-video problem_phone_video-1"
                                imageId="29"
                            />

                            <ProblemPhoneItem
                                videoSrc={REEL_VIDEO_LINKS[1]}
                                reelLink={REEL_INSTAGRAM_LINKS[1]}
                                reelName="Ova"
                                poster=""
                                videoClassName="u-video problem_phone_video-1"
                                imageId="29"
                            />

                            <div className="problem_phone_item has-dynamic-island">
                                <div
                                    className="problem_phone_video_wrap"
                                    style={{ position: "relative" }}
                                >
                                    <video
                                        src={REEL_VIDEO_LINKS[2]}
                                        playsInline
                                        loop
                                        muted
                                        preload="metadata"
                                        poster="images/17c85ccb-3729-493d-b184-0f70a15a8d1f.jpg"
                                        className="u-video u-object-position-98 problem_phone_video-3"
                                    >
                                    </video>

                                    <VideoImageLink imageId="30" />

                                    <ReelLink href={REEL_INSTAGRAM_LINKS[2]} name="Yukti" />

                                    <div className="problem_phone_video-3">
                                    </div>
                                </div>
                            </div>

                            <ProblemPhoneItem
                                videoSrc={REEL_VIDEO_LINKS[3]}
                                reelLink={REEL_INSTAGRAM_LINKS[3]}
                                reelName="After Fly"
                                poster="images/d0066876-a832-4769-a9af-e88d8039cbe7.jpg"
                                videoClassName="u-video problem_phone_video-2"
                                imageId="31"
                            />

                            <ProblemPhoneItem
                                videoSrc={REEL_VIDEO_LINKS[4]}
                                reelLink={REEL_INSTAGRAM_LINKS[4]}
                                reelName="Shubham One Collection"
                                poster=""
                                videoClassName="u-video problem_phone_video-2"
                                imageId="31"
                            />
                        </div>

                        <div className="problem_center_gradient">
                        </div>
                    </div>

                    <div className="problem_bottom_wrap">
                        <ProblemFeatureItem
                            title="Thumb-Stopping Frames"
                            dataId="1"
                        />

                        <ProblemFeatureItem
                            title="One Shoot. Multiple Outputs."
                            dataId="2"
                        />

                        <ProblemFeatureItem
                            title="Always On Your Feed"
                            dataId="3"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
    

// Subcomponents

function ProblemPhoneItem({
    videoSrc,
    reelLink,
    reelName,
    poster,
    videoClassName,
    imageId
}: {
    videoSrc: string;
    reelLink: string;
    reelName: string;
    poster?: string;
    videoClassName: string;
    imageId: string;
}) {
    return (
        <div className="problem_phone_item">
            <video
                src={videoSrc}
                playsInline
                autoPlay
                loop
                muted
                preload="metadata"
                poster={poster}
                className={videoClassName}
            >
            </video>

            <VideoImageLink imageId={imageId} />
            <ReelLink href={reelLink} name={reelName} />
        </div>
    );
}

function ReelLink({ href, name }: { href: string; name: string }) {
    return (
        <a
            className="problem_reel_link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${name} reel on Instagram`}
        >
            <span>View reel ↗</span>
        </a>
    );
}

function ProblemFeatureItem({
    title,
    dataId
}: {
    title: string;
    dataId: string;
}) {
    return (
        <div className="problem_bottom_item">
            <FeatureHeading title={title} />

            <Paragraph dataId={dataId} variant={true} />
        </div>
    );
}
    

export default ProblemSection
