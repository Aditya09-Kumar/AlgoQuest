/**
 * Dashboard Orders Page
 *
 * Shows user's order history and payment status.
 */

import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { ShoppingBag, ExternalLink, CreditCard, CheckCircle, XCircle, Clock } from "lucide-react";
import { requireAuth } from "~/lib/auth.server";
import { getOrders } from "~/lib/api.server";

export const meta: MetaFunction = () => {
  return [{ title: "Orders - AlgoQuest" }];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const { user, accessToken } = await requireAuth(request);

  const ordersResponse = await getOrders(accessToken);

  return json({
    user,
    orders: ordersResponse.results,
  });
}

function formatPrice(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

function getStatusIcon(status: string) {
  switch (status) {
    case "paid":
      return <CheckCircle size={16} className="text-success-500" />;
    case "failed":
      return <XCircle size={16} className="text-error-500" />;
    case "created":
    case "pending":
      return <Clock size={16} className="text-warning-500" />;
    default:
      return <CreditCard size={16} className="text-gray-400" />;
  }
}

function getStatusStyles(status: string) {
  switch (status) {
    case "paid":
      return "bg-success-100 text-success-700";
    case "failed":
      return "bg-error-100 text-error-700";
    case "created":
    case "pending":
      return "bg-warning-100 text-warning-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function DashboardOrders() {
  const { orders } = useLoaderData<typeof loader>();

  // Calculate totals
  const totalPaid = orders
    .filter((o) => o.status === "paid")
    .reduce((sum, o) => sum + o.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Order History</h1>
        <p className="mt-1 text-gray-600">
          View your past purchases and payment status.
        </p>
      </div>

      {/* Summary Cards */}
      {orders.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{orders.length}</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-500">Successful Payments</p>
            <p className="text-2xl font-bold text-success-600 mt-1">
              {orders.filter((o) => o.status === "paid").length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <p className="text-sm text-gray-500">Total Spent</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatPrice(totalPaid)}
            </p>
          </div>
        </div>
      )}

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {orders.length > 0 ? (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Order ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Course
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Payment Method
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-mono text-gray-600">
                          #{order.id.slice(0, 8).toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {order.cohort_name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {order.pricing_tier_name}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">
                          {formatPrice(order.amount)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full ${getStatusStyles(
                            order.status
                          )}`}
                        >
                          {getStatusIcon(order.status)}
                          {order.status_display}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(order.created_at).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                        {order.paid_at && (
                          <span className="block text-xs text-gray-400">
                            Paid{" "}
                            {new Date(order.paid_at).toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                        {order.payment_method || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-gray-100">
              {orders.map((order) => (
                <div key={order.id} className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-medium text-gray-900">
                        {order.cohort_name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.pricing_tier_name}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusStyles(
                        order.status
                      )}`}
                    >
                      {getStatusIcon(order.status)}
                      {order.status_display}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">
                      {new Date(order.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="font-medium text-gray-900">
                      {formatPrice(order.amount)}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-gray-400">
                    Order #{order.id.slice(0, 8).toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag size={28} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No orders yet
            </h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              You haven&apos;t made any purchases yet. Explore our courses and
              enroll today!
            </p>
            <Link
              to="/#pricing"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              View Courses
              <ExternalLink size={16} />
            </Link>
          </div>
        )}
      </div>

      {/* Payment Info */}
      {orders.length > 0 && (
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-2">
            Need a receipt or invoice?
          </h3>
          <p className="text-sm text-gray-600">
            Contact our support team at{" "}
            <a
              href="mailto:support@algoquest.com"
              className="text-primary-600 hover:underline"
            >
              support@algoquest.com
            </a>{" "}
            and we&apos;ll send you a detailed invoice for your records.
          </p>
        </div>
      )}
    </div>
  );
}
