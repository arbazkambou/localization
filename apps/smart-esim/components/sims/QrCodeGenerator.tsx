"use client";

import { QRCode } from "@workspace/core/components/QrCode";
import { useQrCodeActions } from "@workspace/core/hooks/misc/useQrCodeActions";
import { Download, Share2 } from "lucide-react";

interface QrCodeGeneratorProps {
  qrCodeValue: string | null;
  isShareable?: boolean;
}

const QrCodeGenerator: React.FC<QrCodeGeneratorProps> = ({
  qrCodeValue,
  isShareable,
}) => {
  const { downloadQrCode, shareQrCode, shareWithFallback, svgRef } =
    useQrCodeActions();

  return (
    <div>
      {qrCodeValue ? (
        <div className="flex flex-col gap-3">
          <div ref={svgRef}>
            <QRCode value={qrCodeValue} size={70} className="qr-code-svg" />
          </div>
          {isShareable && (
            <div className="flex items-center gap-2 text-primary">
              <Download onClick={downloadQrCode} className="cursor-pointer" />
              <Share2
                onClick={() => shareQrCode().catch(shareWithFallback)}
                className="cursor-pointer"
              />
            </div>
          )}
        </div>
      ) : (
        <p className="rounded bg-info/10 p-2 text-xs text-info">
          Package activation is in process...
        </p>
      )}
    </div>
  );
};

export default QrCodeGenerator;
