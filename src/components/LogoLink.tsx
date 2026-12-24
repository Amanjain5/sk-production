import React from "react";
import type { JSX } from "react/jsx-runtime";
import { Link } from "react-router-dom";

import Img from "./Img.tsx";

// Component

function LogoLink({
  className,
  imageId,
}: {
  className: string;
  imageId: string;
}) {
  return (
    <Link
      to="/"
      aria-label="SKYP Home"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={className}
    >
      <Img id={imageId} />
    </Link>
  );
}

export default LogoLink;
