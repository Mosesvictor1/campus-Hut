import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import NotFound from "./NotFound";

const TEST_REFERENCE = /^MOCK-\d+-[A-Za-z0-9_]{1,60}$/;
const CURRENCY = /^[A-Z]{3}$/;

/**
 * Stand-in for a payment provider's checkout page, used while testing the
 * mobile app's payment flow (PAYMENT_MOCK_MODE). It takes no details and moves
 * no money, and only works for test references starting with "MOCK-".
 * Remove this page, its route and the mode once the real backend is live.
 */
const MockCheckout = () => {
  const [params] = useSearchParams();
  const reference = params.get("reference") ?? "";
  const valid = TEST_REFERENCE.test(reference);
  const amount = Number(params.get("amount"));
  const currency = params.get("currency") ?? "";
  const price =
    Number.isFinite(amount) && amount > 0 && CURRENCY.test(currency)
      ? `${currency} ${amount.toFixed(2)}`
      : null;

  useEffect(() => {
    if (!valid) return undefined;
    document.title = "Test checkout";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => {
      document.head.removeChild(robots);
    };
  }, [valid]);

  if (!valid) return <NotFound />;

  // Like a real provider, both outcomes send the user to the return page.
  const returnLink = `/payment/return?reference=${encodeURIComponent(reference)}`;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#EAF3EA] px-4 py-10">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-lg">
        <p className="mb-4 rounded-lg bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-900">
          TEST CHECKOUT · no money is charged
        </p>
        <h1 className="text-2xl font-bold text-gray-900">Mobile Money payment</h1>
        {price && (
          <p className="mt-2 text-3xl font-bold text-[#1F641A]">{price}</p>
        )}
        <p className="mt-2 break-all text-xs text-gray-500">
          Reference: <span className="select-all">{reference}</span>
        </p>

        <a
          href={returnLink}
          className="mt-6 block w-full rounded-xl bg-[#1F641A] py-4 text-center font-semibold text-white"
        >
          Approve payment
        </a>
        <a
          href={returnLink}
          className="mt-3 block w-full rounded-xl border border-gray-200 py-4 text-center font-semibold text-gray-700"
        >
          Cancel
        </a>
        <p className="mt-4 text-xs text-gray-500">
          The result shown in the app is set by the app's test settings.
        </p>
      </div>
    </div>
  );
};

export default MockCheckout;
