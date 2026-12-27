"use client";

import * as React from "react";
import { INTEREST_EVENT, type Interest } from "@/lib/interests";

type InterestLinkProps = Omit<React.ComponentPropsWithoutRef<"a">, "href" | "onClick"> & {
  interest: Interest;
};

/** Links to the contact form and preselects what the visitor is asking about. */
export const InterestLink = React.forwardRef<HTMLAnchorElement, InterestLinkProps>(
  ({ interest, ...props }, ref) => (
    <a
      ref={ref}
      {...props}
      href="#contact"
      onClick={() => window.dispatchEvent(new CustomEvent<Interest>(INTEREST_EVENT, { detail: interest }))}
    />
  )
);
InterestLink.displayName = "InterestLink";
