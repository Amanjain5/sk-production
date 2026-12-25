import React from "react";
import type { JSX } from "react/jsx-runtime";

import Img from "./Img.tsx";
import Curved_right_arrow from "./icons/Curved_right_arrow.tsx";
import VideoImageLink from "./VideoImageLink.tsx";

type ServiceItemData = {
  title: string;
  description: string;
  imageId: string;
  videoImageId: string;
  poster: string;
};

// Component

function ServiceItem({ dataId }: { dataId: string }) {
  const { title, description, imageId, videoImageId, poster }: ServiceItemData =
    getServiceItemData(dataId);

  return (
    <div
      data-hover={""}
      role={"listitem"}
      className={"services_item u-grid-custom w-dyn-item"}
    >
      <div className={"services_line_wrap"}>
        <div
          style={{
            backgroundColor: "rgba(255,255,255,0.2)",
          }}
          className={"g_line"}
        ></div>
      </div>

      <div className={"services_visual_wrap u-position-relative"}>
        <div className={"services_visual_empty"}></div>

        <div className={"services_img_wrap"}>
          <Img id={imageId} />
        </div>

        <div className={"services_visual_pixels"}>
          <div className={"services_visual_pixel sf-hidden"}></div>
        </div>
      </div>

      <div className={"services_title_wrap"}>
        <div
          data-services-item={"number"}
          className={"services_title_number u-text-style-small u-color-faded"}
        ></div>

        <div className={"services_title_wrapper"}>
          <div className={"services_title_icon"}>
            <Curved_right_arrow />
          </div>

          <h2 className={"services_title_text u-text-style-h3 u-text-trim-on"}>
            {title}
          </h2>
        </div>
      </div>

      <div className={"services_desc_wrap"}>
        <div
          data-number={"60"}
          className={
            "c-paragraph w-variant-61d538b2-709c-eb7a-4258-8c0890dc07fc w-richtext u-rich-text u-color-faded-30 u-weight-medium u-letter-spacing-loose-2 u-line-height-6"
          }
        >
          <p>{description}</p>
        </div>
      </div>

      <div className={"clickable_wrap u-cover-absolute"}>
        <a
          className={"clickable_link w-inline-block"}
          href="/contact#contact-form"
          aria-label={`Contact us about ${title}`}
        ></a>
      </div>

      <div className={"services_item_bg"}>
        {/* Hover video disabled for this section */}
        <div
          className={"services_item_bg-video w-embed"}
          style={{
            position: "relative",
          }}
        >
          {/* <video
            className={"services_item_bg-video lazy-video"}
            muted={""}
            loop={""}
            playsInline={""}
            preload={"none"}
            poster={poster}
          >
            <source type={"video/mp4"}></source>
          </video>

          <VideoImageLink imageId={videoImageId} /> */}
        </div>
      </div>
    </div>
  );
}

function getServiceItemData(id: string | number): ServiceItemData {
  const data: Record<string, ServiceItemData> = {
    "0": {
      title: "Single Production",
      description:
        "Brand films, ad commercials and launch campaigns. For brands with a product drop, festive campaign or big moment to capture.",
      imageId: "32",
      videoImageId: "33",
      poster: "/images/Cinematic%20RED%20Camera%20on%20Set.png",
    },

    "1": {
      title: "Production Retainer",
      description:
        "Recurring shoot days and a steady stream of reels and creatives every month. For brands that need consistent output without starting from zero each time.",
      imageId: "34",
      videoImageId: "35",
      poster: "/images/Behind-the-Scenes%20Interview%20Setup.png",
    },

    "2": {
      title: "Always-On Partnership",
      description:
        "Your complete content department: monthly shoots, weekly deliveries, influencer content and a direct line to our directors. For brands that treat content as infrastructure, not a one-time project.",
      imageId: "36",
      videoImageId: "37",
      poster: "/images/Filming%20Among%20Golden%20Desert%20Dunes.png",
    },
  };

  return data[String(id)] ?? data["0"];
}

export default ServiceItem;
