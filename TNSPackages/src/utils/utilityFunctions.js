// export const isSilkBrowser = () => {
//   // Logic to determine if the browser is Silk
//   return navigator.userAgent.includes("Silk");
// };

export const isSilkBrowser = () => {
  const ua = navigator.userAgent;

  // Detects standalone Silk, the integrated web platform, and Fire TV hardware codes
  return (
    /\bSilk\b/.test(ua) ||
    ua.includes("AmazonWebAppPlatform") ||
    /\bAFT[BSTM]\b/.test(ua)
  );

  //uncomment below for testing, and comment out the actual detection logic above
  // return true;
};

export const isFullyKioskBrowser = () => {
  const ua = navigator.userAgent || "";
  return (
    ua.includes("FullyKiosk") ||
    ua.includes("Fully") ||
    (typeof window.fully !== "undefined" &&
      typeof window.fully.getFullyVersion === "function")
  );
};

export const isHisenseTV = () => {
  const ua = navigator.userAgent || "";
  return (
    /Hisense/i.test(ua) ||
    /AOSP/i.test(ua) ||
    /\b(?:H[A-Z]*[0-9]{3,}|VIDAA)\b/i.test(ua)
  );
};
