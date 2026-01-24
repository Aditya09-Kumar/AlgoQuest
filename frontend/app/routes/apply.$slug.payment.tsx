/**
 * Payment Page
 *
 * Handles Razorpay payment integration for cohort applications.
 * Supports both demo mode (for development) and live mode.
 */

import type { ActionFunctionArgs, LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { Form, Link, useActionData, useLoaderData, useNavigation, useSubmit } from "@remix-run/react";
import {
  ArrowLeft,
  CheckCircle,
  CreditCard,
  Loader2,
  Shield,
  AlertCircle,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  getCohortBySlug,
  getApplication,
  createOrder,
  verifyPayment,
  ApiError,
} from "~/lib/api.server";
import { requireAuth } from "~/lib/auth.server";

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  return [
    { title: `Complete Payment - AlgoQuest` },
    { name: "description", content: "Complete your payment to enroll" },
  ];
};

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { user, accessToken } = await requireAuth(request);

  const { slug } = params;
  if (!slug) {
    throw new Response("Not Found", { status: 404 });
  }

  const url = new URL(request.url);
  const applicationId = url.searchParams.get("application");

  if (!applicationId) {
    return redirect(`/apply/${slug}`);
  }

  // Get cohort details
  const cohort = await getCohortBySlug(slug);
  if (!cohort) {
    throw new Response("Cohort not found", { status: 404 });
  }

  // Get the specific application
  const application = await getApplication(accessToken, applicationId);
  if (!application) {
    return redirect(`/apply/${slug}`);
  }

  // Create Razorpay order
  try {
    const orderData = await createOrder(accessToken, applicationId);

    return json({
      cohort,
      application,
      user,
      orderData,
    });
  } catch (error) {
    if (error instanceof ApiError) {
      const data = error.data as Record<string, string> | undefined;
      const message = data?.detail || "Failed to create order";

      // If already enrolled, redirect to dashboard
      if (message.includes("already enrolled")) {
        return redirect("/dashboard/courses");
      }

      return json({
        cohort,
        application,
        user,
        orderData: null,
        error: message,
      });
    }
    throw error;
  }
}

export async function action({ request, params }: ActionFunctionArgs) {
  const { accessToken } = await requireAuth(request);

  const { slug } = params;
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "verify") {
    const razorpay_order_id = formData.get("razorpay_order_id") as string;
    const razorpay_payment_id = formData.get("razorpay_payment_id") as string;
    const razorpay_signature = formData.get("razorpay_signature") as string;

    try {
      await verifyPayment(accessToken, {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
      });

      return redirect(`/apply/${slug}/success`);
    } catch (error) {
      if (error instanceof ApiError) {
        const data = error.data as Record<string, string> | undefined;
        return json(
          { error: data?.detail || "Payment verification failed" },
          { status: 400 }
        );
      }
      throw error;
    }
  }

  if (intent === "demo_payment") {
    // Demo mode: simulate successful payment
    const razorpay_order_id = formData.get("razorpay_order_id") as string;

    try {
      await verifyPayment(accessToken, {
        razorpay_order_id,
        razorpay_payment_id: `demo_pay_${Date.now()}`,
        razorpay_signature: `demo_signature_${Date.now()}`,
      });

      return redirect(`/apply/${slug}/success`);
    } catch (error) {
      if (error instanceof ApiError) {
        const data = error.data as Record<string, string> | undefined;
        return json(
          { error: data?.detail || "Payment verification failed" },
          { status: 400 }
        );
      }
      throw error;
    }
  }

  return json({ error: "Invalid action" }, { status: 400 });
}

function formatPrice(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill: {
    name: string;
    email: string;
    contact?: string;
  };
  theme: {
    color: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;
  close: () => void;
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export default function PaymentPage() {
  const loaderData = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const submit = useSubmit();
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "failed">("idle");
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  const { cohort, application, user, orderData } = loaderData;
  const error = "error" in loaderData ? loaderData.error : actionData?.error;
  const isSubmitting = navigation.state === "submitting";

  // Load Razorpay script
  useEffect(() => {
    if (!orderData?.is_demo) {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => setRazorpayLoaded(true);
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    }
  }, [orderData?.is_demo]);

  const handlePayment = () => {
    if (!orderData) return;

    if (orderData.is_demo) {
      // Demo mode: submit form directly
      setPaymentStatus("processing");
      const formData = new FormData();
      formData.set("intent", "demo_payment");
      formData.set("razorpay_order_id", orderData.order_id);
      submit(formData, { method: "post" });
      return;
    }

    if (!razorpayLoaded || !window.Razorpay) {
      alert("Payment gateway is loading. Please try again.");
      return;
    }

    setPaymentStatus("processing");

    const options: RazorpayOptions = {
      key: orderData.key_id,
      amount: orderData.amount,
      currency: orderData.currency,
      name: "AlgoQuest",
      description: `${cohort.name} - ${application.pricing_tier.name}`,
      order_id: orderData.order_id,
      handler: (response) => {
        // Submit verification form
        const formData = new FormData();
        formData.set("intent", "verify");
        formData.set("razorpay_order_id", response.razorpay_order_id);
        formData.set("razorpay_payment_id", response.razorpay_payment_id);
        formData.set("razorpay_signature", response.razorpay_signature);
        submit(formData, { method: "post" });
      },
      prefill: {
        name: user.full_name,
        email: user.email,
        contact: user.phone || undefined,
      },
      theme: {
        color: "#2563eb",
      },
      modal: {
        ondismiss: () => {
          setPaymentStatus("idle");
        },
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  if (!orderData && error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-error-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="text-error-600" size={32} />
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            Unable to Process Payment
          </h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link
            to={`/apply/${cohort.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700"
          >
            <ArrowLeft size={16} />
            Back to Application
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container-custom py-4">
          <Link
            to={`/apply/${cohort.slug}`}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={18} />
            <span>Back to Application</span>
          </Link>
        </div>
      </header>

      <main className="container-custom py-8 lg:py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 text-center">
            Complete Your Payment
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Review your order and complete payment to enroll
          </p>

          {/* Order Summary */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">Order Summary</h2>
            </div>

            <div className="p-6">
              {/* Cohort Info */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-medium text-gray-900">{cohort.name}</h3>
                  <p className="text-sm text-gray-500">
                    {application.pricing_tier.name}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    {formatPrice(application.pricing_tier.price)}
                  </p>
                  {application.pricing_tier.original_price &&
                    application.pricing_tier.original_price > application.pricing_tier.price && (
                      <p className="text-sm text-gray-400 line-through">
                        {formatPrice(application.pricing_tier.original_price)}
                      </p>
                    )}
                </div>
              </div>

              {/* Features */}
              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  What&apos;s included:
                </p>
                <ul className="space-y-1">
                  {application.pricing_tier.features.slice(0, 4).map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <CheckCircle size={14} className="text-success-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Total */}
              <div className="border-t border-gray-200 mt-4 pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-primary-600">
                    {formatPrice(application.pricing_tier.price)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-error-50 border border-error-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="text-error-500 shrink-0 mt-0.5" size={18} />
              <p className="text-error-700">{error}</p>
            </div>
          )}

          {/* Demo Mode Notice */}
          {orderData?.is_demo && (
            <div className="mb-6 p-4 bg-warning-50 border border-warning-200 rounded-lg">
              <p className="text-sm text-warning-800">
                <strong>Demo Mode:</strong> This is a test environment. No real
                payment will be processed. Click the button below to simulate a
                successful payment.
              </p>
            </div>
          )}

          {/* Payment Button */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <button
              type="button"
              onClick={handlePayment}
              disabled={isSubmitting || paymentStatus === "processing"}
              className="w-full btn-primary btn-lg flex items-center justify-center gap-2"
            >
              {isSubmitting || paymentStatus === "processing" ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard size={20} />
                  {orderData?.is_demo ? "Complete Demo Payment" : "Pay Now"}
                </>
              )}
            </button>

            {/* Security Note */}
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
              <Shield size={14} />
              <span>
                {orderData?.is_demo
                  ? "Demo mode - No real charges"
                  : "Secured by Razorpay. Your payment information is encrypted."}
              </span>
            </div>
          </div>

          {/* Payment Methods */}
          {!orderData?.is_demo && (
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 mb-3">Accepted payment methods</p>
              <div className="flex items-center justify-center gap-4 text-gray-400">
                <span className="text-xs">UPI</span>
                <span className="text-xs">Cards</span>
                <span className="text-xs">Net Banking</span>
                <span className="text-xs">Wallets</span>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
