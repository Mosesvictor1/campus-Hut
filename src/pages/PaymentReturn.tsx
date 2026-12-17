import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getPlatform } from "@/lib/platform";

// The backend puts the user's email in `reference`. Keep in step with the
// mobile app, which ignores anything else.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Where checkout sends mobile app users back (/payment/return?reference={email}).
 * Phones do not always open the app from this link by themselves, so the page
 * opens it through the campushut:// scheme and offers a button.
 *
 * Success and cancel both land here, so the page never states a result: the
 * app checks it with the payment API.
 */
const PaymentReturn = () => {
  const [params] = useSearchParams();
  // An unencoded "+" in an email arrives as a space, so it is put back.
  // The backend may append a second "?reference=fcr-..." to the link, so the
  // email is everything before the first "?" or "&".
  const candidate = (params.get("reference") ?? "")
    .split(/[?&]/)[0]
    .trim()
    .replace(/ /g, "+");
  const reference =
    candidate.length <= 254 && EMAIL_PATTERN.test(candidate) ? candidate : "";
  const detected = getPlatform();
  // A phone in "Desktop site" mode hides its Android UA; a touch screen still
  // means the app is the right place to go, so keep the button.
  const platform =
    detected === "other" && navigator.maxTouchPoints > 0 ? "android" : detected;

  // The backend may append a second "?reference=fcr-..." (the payment
  // reference) after the email. Pass both to the app.
  const rawReference = params.get("reference") ?? "";
  const paymentReference =
    rawReference
      .split(/[?&]/)
      .slice(1)
      .map((part) => part.replace(/^reference=/, "").trim())
      .reverse()
      .find((part) => /^[A-Za-z0-9][A-Za-z0-9._=-]{3,127}$/.test(part)) ??
    (rawReference && !rawReference.includes("@") &&
    /^[A-Za-z0-9][A-Za-z0-9._=-]{3,127}$/.test(rawReference)
      ? rawReference
      : "");

  const query = new URLSearchParams({
    ...(reference ? { email: reference } : {}),
    ...(paymentReference ? { reference: paymentReference } : {}),
  }).toString();
  const queryString = query ? `?${query}` : "";
  const appLink = `campushut://payment/return${queryString}`;
  // Android: the intent form opens the Play Store if the app is missing.
  const buttonLink =
    platform === "android"
      ? `intent://payment/return${queryString}#Intent;scheme=campushut;package=com.campushut.app;end`
      : appLink;

  useEffect(() => {
    document.title = "Return to CampusHut";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => {
      document.head.removeChild(robots);
    };
  }, []);

  // Browsers may block this without a tap; the button covers that.
  useEffect(() => {
    if (platform !== "other") window.location.replace(appLink);
  }, [platform, appLink]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#EAF3EA] px-4 py-10">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-lg">
        <img src="/icon.png" alt="CampusHut" className="mx-auto h-16 w-16 rounded-2xl" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          Return to CampusHut
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          {platform === "other"
            ? "Open the CampusHut app on your phone to see your payment status."
            : "Your payment status is shown in the app. If it doesn't open by itself, tap the button below."}
        </p>

        {platform !== "other" && (
          <a
            href={buttonLink}
            className="mt-6 block w-full rounded-xl bg-[#1F641A] py-4 text-center font-semibold text-white"
          >
            Return to CampusHut
          </a>
        )}

      </div>
    </div>
  );
};

export default PaymentReturn;
