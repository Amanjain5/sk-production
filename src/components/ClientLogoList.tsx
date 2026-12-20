import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ClientBottomItem from './ClientBottomItem.tsx'


// Component

        const CLIENT_LOGOS = [
            { src: "/logos/logo-6.svg", alt: "TONI&GUY" },
            { src: "/logos/logo-2.svg", alt: "Botany Bistro" },
            { src: "/logos/logo-0.svg", alt: "Shamiyana" },
            { src: "/logos/logo-8.svg", alt: "Wellness" },
            { src: "/logos/logo-5.svg", alt: "DSN Designs" },
            { src: "/logos/logo-3.svg", alt: "Bed & Fur" },
        ];

        function ClientLogoList() {
            return (
                <div role={"list"} className={"clients_logo_list w-dyn-items"}>
                    {CLIENT_LOGOS.map((logo, idx) => (
                        <ClientBottomItem
                            key={logo.alt}
                            imageId={String(idx)}
                            src={logo.src}
                            alt={logo.alt}
                        />
                    ))}
                </div>
            );
        }
    

export default ClientLogoList
