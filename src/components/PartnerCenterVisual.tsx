import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Triangle_play_button from './icons/Triangle_play_button.tsx'


// Component

        function PartnerCenterVisual() {
            return (
                <div className="partner_center_visual">
                    <div className="hero_bg_wrap">
                        <div className="partner_center_play_btn">
                            <div className="partner_center_play_icon">
                                <Triangle_play_button />
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    

export default PartnerCenterVisual
