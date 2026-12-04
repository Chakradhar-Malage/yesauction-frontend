import { ArrowRight, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import VerificationRow from "./VerificationRow";
import { User } from "../../types/User";
import { ROUTES } from "../../utils/routes";

export default function TrustSafety({ user }: { user: User }) {
  const navigate = useNavigate();
  const mobileVerified = user.mobileNumberVerified ?? false;

  return (
    <section className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Trust & Safety</h2>
          <p className="mt-1 text-sm text-gray-500">
            Verification helps keep our auction marketplace safe.
          </p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-4">
        <VerificationRow
          label="Email Address"
          verified
          description="Your account email is registered."
        />

        {/* Mobile Number with CTA */}
        <div className="flex items-center justify-between border-b py-4 last:border-b-0">
          <div>
            <p className="font-medium text-gray-900">Mobile Number</p>
            <p className="mt-0.5 text-sm text-gray-500">
              {mobileVerified
                ? "Your mobile number is verified."
                : "Verify your mobile number to increase account security."}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {mobileVerified ? (
              <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                ✓ Verified
              </span>
            ) : (
              <>
                <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600">
                  ! Not Verified
                </span>
                <button
                  type="button"
                  onClick={() => navigate(ROUTES.verification)}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  Verify Now
                </button>
              </>
            )}
          </div>
        </div>

        <VerificationRow
          label="Identity Verification"
          verified={false}
          description="Identity verification has not been completed."
        />
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={() => navigate(ROUTES.verification)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600
                     transition hover:text-blue-700 hover:underline focus:outline-none"
        >
          Manage Verification
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}