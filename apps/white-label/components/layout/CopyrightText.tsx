"use client";

import FooterLink from "@/components/ui/links/FooterLink";

function CopyrightText() {
  return (
    <p className="flex items-center justify-center text-sm xl:justify-start">
      © {new Date().getFullYear()}{" "}
      <FooterLink href="/" className="mx-1">
        Yaalo.
      </FooterLink>
      All Rights Reserved
    </p>
  );
}

export default CopyrightText;
