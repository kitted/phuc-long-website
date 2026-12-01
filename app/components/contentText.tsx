"use client";

import React from "react";

interface Props {
  overlayText?: string;
  as?: "h1" | "h2";
}

const ContentText: React.FC<Props> = ({ overlayText, as: Heading = "h1" }) => {

  return (
    <div className="w-full">
      {overlayText && (
        <div className="bottom-0 w-full flex justify-center py-10 sm:py-1 md:py-10 lg:py-10">
          <Heading
            className="site-section-title font-semibold text-center px-4"
          >
            {overlayText}
          </Heading>
        </div>
      )}
    </div>
  );
};

export default ContentText;
