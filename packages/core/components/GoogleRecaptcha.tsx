"use client";

import ReCAPTCHA from "react-google-recaptcha";
import { useState } from "react";

interface GoogleRecaptchaProps {
  siteKey: string;
  onChange: (token: string | null) => void;
  className?: string;
}

export default function GoogleRecaptcha({
  siteKey,
  onChange,
  className,
}: GoogleRecaptchaProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={className}>
      <ReCAPTCHA
        sitekey={siteKey}
        onChange={onChange}
        asyncScriptOnLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}
