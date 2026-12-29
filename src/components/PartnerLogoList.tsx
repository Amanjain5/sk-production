import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import PartnerLogoItem from './PartnerLogoItem.tsx'


// Component

        function PartnerLogoList() {
            return (
                <div className={"partner_logo_list_wrap"}>
                    <PartnerLogoGroup />
                    <PartnerLogoGroup />
                    <PartnerLogoGroup />
                </div>
            );
        }
    

// Subcomponents

        const PARTNER_LOGOS = [
            { src: "/logos/logo-6.svg", alt: "TONI&GUY" },
            { src: "/logos/logo-2.svg", alt: "Botany Bistro" },
            { src: "/logos/logo-0.svg", alt: "Shamiyana" },
            { src: "/logos/logo-8.svg", alt: "Wellness" },
            { src: "/logos/logo-5.svg", alt: "DSN Designs" },
            { src: "/logos/logo-3.svg", alt: "Bed & Fur" },
            { src: "/logos/logo-4.svg", alt: "Chitrakoot" },
            { src: "/logos/logo-7.svg", alt: "Mark" },
            { src: "/logos/logo-1.webp", alt: "Salasar Triumph" },
            { src: "/logos/H-and-M.png", alt: "H&M" },
            { src: "/logos/Red-Bull.png", alt: "Red Bull" },
            { src: "/logos/Reebok.png", alt: "Reebok" },
        ];

        // Seamless continuous infinite marquee
        const MARQUEE_LOGOS = [...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS];

        function PartnerLogoGroup() {
            return (
                <div className={"u-display-contents w-dyn-list"}>
                    <div
                        role={"list"}
                        className={"partner_logo_list w-dyn-items"}
                    >
                        {MARQUEE_LOGOS.map((logo, idx) => (
                            <PartnerLogoItem
                                key={`${logo.alt}-${idx}`}
                                src={logo.src}
                                alt={logo.alt}
                            />
                        ))}
                    </div>
                </div>
            );
        }
    

export default PartnerLogoList
