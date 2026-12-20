import React from 'react'
import type { JSX } from 'react/jsx-runtime'
import { Link } from 'react-router-dom'

import Curved_arrow_turn_right from './icons/Curved_arrow_turn_right.tsx'


// Component

        function CallToAction({
            text,
            to = "/contact#contact-form"
        }: {
            text: string;
            to?: string;
        }) {
            const handleClick = () => {
                const el = document.getElementById('contact-form') || document.getElementById('wf-form-Contact-Form');
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    const firstInput = el.querySelector<HTMLElement>('input, textarea');
                    firstInput?.focus({ preventScroll: true });
                }
            };

            return (
                <div
                    data-trigger={"hover focus"}
                    className={"button_cta_wrap"}
                >
                    <div className={"button_cta_element w-variant-85e5cda1-3aa4-d008-e746-b612baa98508"}>
                        <div className={"button_cta_icon w-variant-85e5cda1-3aa4-d008-e746-b612baa98508"}>
                            <Curved_arrow_turn_right />
                        </div>
                        <div
                            data-chars-stagger={""}
                            className={"button_cta_text w-variant-85e5cda1-3aa4-d008-e746-b612baa98508"}
                        >
                            {text}
                        </div>
                        <div className={"button_cta_line"}>

                        </div>
                    </div>
                    <div className={"clickable_wrap u-cover-absolute"}>
                        <Link
                            to={to}
                            aria-label={text}
                            className={"clickable_link w-inline-block"}
                            onClick={handleClick}
                        />
                    </div>
                </div>
            );
        }
    

export default CallToAction
