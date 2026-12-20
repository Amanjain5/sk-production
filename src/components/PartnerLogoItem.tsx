import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Img from './Img.tsx'


    
// Component

        function PartnerLogoItem({
            imgId,
            src,
            alt,
        }: {
            imgId?: string;
            src?: string;
            alt?: string;
        }) {
            return (
                <div
                    role={"listitem"}
                    className={"partner_logo_item w-dyn-item"}
                >
                    <div className={"partner_logo_img"}>
                        {src ? (
                            <img
                                loading="lazy"
                                alt={alt || "Partner Logo"}
                                className="u-object-fit-contain"
                                src={src}
                            />
                        ) : (
                            <Img id={imgId} />
                        )}
                    </div>
                </div>
            );
        }
    

export default PartnerLogoItem
