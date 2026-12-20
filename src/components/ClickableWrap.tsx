import React from 'react'
import type { JSX } from 'react/jsx-runtime'
import { Link } from 'react-router-dom'



// Component

        function ClickableWrap({
            to,
            ariaLabel,
        }: {
            to?: string;
            ariaLabel?: string;
        }) {
            return (
                <div className={"clickable_wrap u-cover-absolute"}>
                    {to ? (
                        <Link
                            to={to}
                            aria-label={ariaLabel}
                            className={"clickable_link w-inline-block"}
                        />
                    ) : (
                        <a className={"clickable_link w-inline-block"} />
                    )}
                </div>
            );
        }
    

export default ClickableWrap
