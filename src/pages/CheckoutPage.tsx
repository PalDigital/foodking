import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, CreditCard, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageBanner } from '../components/PageBanner';
import { OrderRecord } from '../types';

export const CheckoutPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { cart, cartSubtotal, placeOrder } = useStore();

  const initialCoupon = (searchParams.get('coupon') || '').toUpperCase();
  const couponPercent = initialCoupon === 'KING20' ? 20 : initialCoupon === 'FRESH10' ? 10 : 0;
  const discount = Math.round((cartSubtotal * couponPercent) / 100);
  const discountedSubtotal = Math.max(0, cartSubtotal - discount);
  const deliveryFee = discountedSubtotal === 0 || discountedSubtotal >= 499 ? 0 : 39;
  const gst = Math.round(discountedSubtotal * 0.05);
  const total = discountedSubtotal + deliveryFee + gst;

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!customerName.trim() || !phone.trim() || !email.trim() || !address.trim() || !city.trim() || !pincode.trim()) {
      setError('Please complete all required delivery fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (pincode.replace(/\D/g, '').length < 6) {
      setError('Please enter a valid 6-digit postal pincode.');
      return;
    }

    setError('');
    const record = placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      paymentMethod,
      items: cart.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        portion: item.selectedPortion,
      })),
      subtotal: cartSubtotal,
      discount,
      deliveryFee,
      gst,
      total,
      couponCode: initialCoupon || undefined,
    });
    setConfirmedOrder(record);
  };

  if (confirmedOrder) {
    return (
      <>
        <PageBanner
          title="Order Confirmed"
          subtitle="Your kitchen ticket is live and our chefs have begun preparing your meal."
          breadcrumb="Order Confirmed"
        />
        <section className="py-14 bg-[#F7F5F2]">
          <div className="max-w-2xl mx-auto px-4">
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-black/8 shadow-sm text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D12525] mb-1">
                Order #{confirmedOrder.orderId} Confirmed
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#161618]">
                Thank You, {confirmedOrder.customerName}!
              </h2>
              <p className="mt-2 text-sm text-[#6B6B73]">
                Estimated arrival in <strong className="text-[#161618] tabular-nums">{confirmedOrder.estimatedMinutes} mins</strong> to{' '}
                {confirmedOrder.address}, {confirmedOrder.city}.
              </p>

              <div className="mt-6 p-5 rounded-xl bg-[#F7F5F2] text-left space-y-2 text-sm">
                {confirmedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>
                      {it.quantity}× {it.name} ({it.portion})
                    </span>
                    <span className="font-semibold tabular-nums">₹{it.price * it.quantity}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-black/10 flex justify-between font-bold text-[#161618]">
                  <span>Total Paid ({confirmedOrder.paymentMethod.toUpperCase()})</span>
                  <span className="tabular-nums text-[#D12525]">₹{confirmedOrder.total}</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  to={`/track-order?id=${confirmedOrder.orderId}`}
                  className="px-6 py-3 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
                >
                  Track Live Order
                </Link>
                <Link
                  to="/shop"
                  className="px-6 py-3 rounded-lg border border-black/15 text-sm font-bold uppercase tracking-wide text-[#161618] hover:bg-[#F7F5F2] transition-colors"
                >
                  Back to Menu
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageBanner
        title="Checkout"
        subtitle="Enter your delivery details and select your preferred payment method."
        breadcrumb="Checkout"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {cart.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center max-w-lg mx-auto border border-black/8">
              <h2 className="font-display text-3xl font-bold uppercase text-[#161618] mb-2">
                No Items To Checkout
              </h2>
              <p className="text-sm text-[#6B6B73] mb-6">
                Add items to your cart before proceeding to checkout.
              </p>
              <Link
                to="/shop"
                className="inline-block px-6 py-3 rounded-lg bg-[#D12525] text-white text-sm font-bold uppercase"
              >
                Return to Shop
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Customer Delivery Form */}
              <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-black/8">
                <h2 className="font-display text-2xl font-bold uppercase text-[#161618] mb-6">
                  Delivery Information
                </h2>

                {error && (
                  <div
                    role="alert"
                    className="mb-5 px-4 py-3 rounded-lg bg-[#D12525]/10 text-[#D12525] text-sm font-medium"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chk-name" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Aarav Kulkarni"
                      className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98450 22190"
                      className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-email" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                      Email Address (For Receipt &amp; Tracking) *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-address" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                      Street Address / Apartment *
                    </label>
                    <input
                      id="chk-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="42, 100 Feet Road, Indiranagar"
                      className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-city" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                      City *
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#D12525]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-pin" className="block text-xs font-semibold text-[#1A1A1A] mb-1.5">
                      Postal Pincode *
                    </label>
                    <input
                      id="chk-pin"
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="560038"
                      className="w-full px-4 py-2.5 rounded-lg border border-black/15 text-sm tabular-nums focus:outline-none focus:border-[#D12525]"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <h2 className="font-display text-2xl font-bold uppercase text-[#161618] mt-8 mb-4">
                  Payment Method
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'upi', label: 'Instant UPI', desc: 'GPay / PhonePe / Paytm', Icon: Smartphone },
                    { id: 'card', label: 'Credit / Debit Card', desc: 'Visa / Mastercard / RuPay', Icon: CreditCard },
                    { id: 'cod', label: 'Cash on Delivery', desc: 'Pay at your doorstep', Icon: Truck },
                  ].map(({ id, label, desc, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id as 'upi' | 'card' | 'cod')}
                      className={`p-4 rounded-xl border text-left transition-colors ${
                        paymentMethod === id
                          ? 'border-[#D12525] bg-[#D12525]/5'
                          : 'border-black/12 hover:border-black/30'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 mb-2 ${
                          paymentMethod === id ? 'text-[#D12525]' : 'text-[#6B6B73]'
                        }`}
                        aria-hidden="true"
                      />
                      <p className="text-sm font-bold text-[#161618]">{label}</p>
                      <p className="text-xs text-[#6B6B73] mt-0.5">{desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-black/8">
                <h2 className="font-display text-2xl font-bold uppercase text-[#161618] mb-5">
                  Order Summary
                </h2>

                <ul className="divide-y divide-black/8 mb-5">
                  {cart.map((item) => (
                    <li
                      key={`${item.product.id}-${item.selectedPortion}`}
                      className="py-3 flex justify-between gap-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#161618]">
                          {item.quantity}× {item.product.name}
                        </p>
                        <p className="text-xs text-[#6B6B73]">{item.selectedPortion}</p>
                      </div>
                      <span className="font-bold tabular-nums text-[#161618]">
                        ₹{item.product.price * item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5 text-sm border-t border-black/8 pt-4">
                  <div className="flex justify-between">
                    <span className="text-[#6B6B73]">Subtotal</span>
                    <span className="font-semibold tabular-nums">₹{cartSubtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Promo ({initialCoupon})</span>
                      <span className="tabular-nums">-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#6B6B73]">Delivery</span>
                    <span className="font-semibold tabular-nums">
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B6B73]">GST (5%)</span>
                    <span className="font-semibold tabular-nums">₹{gst}</span>
                  </div>
                  <div className="pt-3 border-t border-black/10 flex justify-between items-baseline">
                    <span className="font-bold text-[#161618]">Total Payable</span>
                    <span className="text-2xl font-extrabold text-[#D12525] tabular-nums">
                      ₹{total}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full py-4 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
                >
                  Place Order · ₹{total}
                </button>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#6B6B73]">
                  <ShieldCheck className="w-4 h-4 text-[#D12525]" aria-hidden="true" />
                  100% Secure Checkout &amp; Fresh Delivery Guarantee
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
};
