import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, ChefHat, PackageCheck, Search, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageBanner } from '../components/PageBanner';
import { OrderRecord } from '../types';

const STEPS = [
  { key: 'Confirmed', label: 'Order Confirmed', Icon: CheckCircle2 },
  { key: 'Preparing', label: 'Kitchen Preparing', Icon: ChefHat },
  { key: 'Out for Delivery', label: 'Out for Delivery', Icon: Truck },
  { key: 'Delivered', label: 'Delivered Hot', Icon: PackageCheck },
] as const;

export const OrderTrackingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { orders, findOrder } = useStore();
  const initialId = searchParams.get('id') || orders[0]?.orderId || 'FK-1042';

  const [lookupId, setLookupId] = useState(initialId);
  const [tracked, setTracked] = useState<OrderRecord | undefined>(() => findOrder(initialId));
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setLookupId(paramId);
      setTracked(findOrder(paramId));
      setNotFound(!findOrder(paramId));
    }
  }, [searchParams, findOrder]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const match = findOrder(lookupId);
    setTracked(match);
    setNotFound(!match);
  };

  const activeStepIndex = tracked
    ? STEPS.findIndex((s) => s.key === tracked.status)
    : 0;

  return (
    <>
      <PageBanner
        title="Track Your Order"
        subtitle="Enter your FoodKing Order ID (e.g. FK-1042) to follow live kitchen and delivery progress."
        breadcrumb="Track Order"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2] min-h-[60vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Lookup Box */}
          <form
            onSubmit={handleLookup}
            className="bg-white rounded-2xl p-6 border border-black/8 shadow-sm flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#6B6B73] absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="Enter Order ID (e.g. FK-1042)"
                className="w-full pl-11 pr-4 py-3 rounded-lg border border-black/15 text-sm font-semibold uppercase focus:outline-none focus:border-[#D12525]"
              />
            </div>
            <button
              type="submit"
              className="px-7 py-3 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
            >
              Track Status
            </button>
          </form>

          {notFound && (
            <div className="bg-white rounded-2xl p-8 text-center border border-black/8">
              <h2 className="font-display text-2xl font-bold uppercase text-[#161618]">
                Order Not Found
              </h2>
              <p className="text-sm text-[#6B6B73] mt-1">
                We could not find order &ldquo;{lookupId}&rdquo;. Try sample order{' '}
                <button
                  type="button"
                  onClick={() => {
                    setLookupId('FK-1042');
                    setTracked(findOrder('FK-1042'));
                    setNotFound(false);
                  }}
                  className="font-bold text-[#D12525] underline"
                >
                  FK-1042
                </button>
                .
              </p>
            </div>
          )}

          {tracked && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-black/8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D12525]">
                    Order #{tracked.orderId}
                  </p>
                  <h2 className="font-display text-3xl font-extrabold uppercase text-[#161618] mt-0.5">
                    {tracked.status}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-[#6B6B73]">Estimated Arrival</p>
                  <p className="text-xl font-extrabold text-[#161618] tabular-nums">
                    {tracked.estimatedMinutes} mins
                  </p>
                </div>
              </div>

              {/* 4-Step Progress Bar */}
              <div className="py-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {STEPS.map(({ key, label, Icon }, idx) => {
                  const completed = idx <= activeStepIndex;
                  return (
                    <div
                      key={key}
                      className={`p-4 rounded-xl border ${
                        completed
                          ? 'bg-[#D12525]/5 border-[#D12525]/30'
                          : 'bg-[#F7F5F2] border-black/5 opacity-60'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 mb-2 ${
                          completed ? 'text-[#D12525]' : 'text-[#6B6B73]'
                        }`}
                        aria-hidden="true"
                      />
                      <p className="text-xs font-bold uppercase text-[#161618]">{label}</p>
                    </div>
                  );
                })}
              </div>

              {/* Order Receipt Summary */}
              <div className="pt-6 border-t border-black/8 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h3 className="font-bold text-[#161618] mb-2">Delivery Address</h3>
                  <p className="text-[#52525B]">{tracked.customerName}</p>
                  <p className="text-[#6B6B73]">
                    {tracked.address}, {tracked.city} – {tracked.pincode}
                  </p>
                  <p className="text-[#6B6B73] tabular-nums mt-1">{tracked.phone}</p>
                </div>

                <div>
                  <h3 className="font-bold text-[#161618] mb-2">Items Ordered</h3>
                  <ul className="space-y-1.5 text-[#52525B]">
                    {tracked.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between">
                        <span>
                          {item.quantity}× {item.name} ({item.portion})
                        </span>
                        <span className="font-semibold tabular-nums">
                          ₹{item.price * item.quantity}
                        </span>
                      </li>
                    ))}
                    <li className="pt-2 border-t border-black/8 flex justify-between font-bold text-[#161618]">
                      <span>Total ({tracked.paymentMethod.toUpperCase()})</span>
                      <span className="tabular-nums text-[#D12525]">₹{tracked.total}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
