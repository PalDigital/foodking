import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageBanner } from '../components/PageBanner';
import { FoodImage } from '../components/FoodImage';

export const CartPage: React.FC = () => {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, clearCart } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; percent: number } | null>(null);
  const [couponMessage, setCouponMessage] = useState('');

  const discount = appliedCoupon ? Math.round((cartSubtotal * appliedCoupon.percent) / 100) : 0;
  const discountedSubtotal = Math.max(0, cartSubtotal - discount);
  const deliveryFee = discountedSubtotal === 0 || discountedSubtotal >= 499 ? 0 : 39;
  const gst = Math.round(discountedSubtotal * 0.05);
  const total = discountedSubtotal + deliveryFee + gst;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'KING20') {
      setAppliedCoupon({ code: 'KING20', percent: 20 });
      setCouponMessage('Coupon KING20 applied (20% off).');
    } else if (code === 'FRESH10') {
      setAppliedCoupon({ code: 'FRESH10', percent: 10 });
      setCouponMessage('Coupon FRESH10 applied (10% off).');
    } else {
      setCouponMessage('Invalid code. Try KING20 or FRESH10.');
    }
  };

  return (
    <>
      <PageBanner
        title="Shopping Cart"
        subtitle="Review your selected dishes, adjust quantities, or apply promo code KING20."
        breadcrumb="Cart"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {cart.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-black/8 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-[#F7F5F2] flex items-center justify-center mx-auto mb-5">
                <ShoppingBag className="w-8 h-8 text-[#D12525]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#161618] mb-2">
                Your Cart Is Empty
              </h2>
              <p className="text-sm text-[#6B6B73] mb-6">
                Add crispy fried chicken, smash burgers, or sourdough pizzas from our shop to begin your order.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
              >
                Explore Menu
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Items List */}
              <div className="lg:col-span-8 bg-white rounded-2xl border border-black/8 overflow-hidden">
                <div className="px-6 py-4 border-b border-black/8 flex items-center justify-between">
                  <h2 className="font-display text-2xl font-bold uppercase text-[#161618]">
                    Order Items ({cart.length})
                  </h2>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-semibold text-[#6B6B73] hover:text-[#D12525] transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>

                <ul className="divide-y divide-black/8">
                  {cart.map((item) => (
                    <li
                      key={`${item.product.id}-${item.selectedPortion}`}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4"
                    >
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="w-24 h-20 rounded-xl overflow-hidden bg-[#F7F5F2] shrink-0"
                      >
                        <FoodImage
                          src={item.product.image}
                          alt={item.product.name}
                          focalClass={item.product.focalClass}
                          className="w-full h-full"
                        />
                      </Link>

                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/product/${item.product.slug}`}
                          className="font-display text-xl font-bold uppercase text-[#161618] hover:text-[#D12525]"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-[#6B6B73] mt-0.5">
                          Portion: {item.selectedPortion} · Unit price: ₹{item.product.price}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5">
                        <div className="inline-flex items-center border border-black/15 rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedPortion,
                                item.quantity - 1
                              )
                            }
                            aria-label="Decrease quantity"
                            className="w-9 h-9 flex items-center justify-center hover:bg-[#F7F5F2]"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-9 text-center text-sm font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedPortion,
                                item.quantity + 1
                              )
                            }
                            aria-label="Increase quantity"
                            className="w-9 h-9 flex items-center justify-center hover:bg-[#F7F5F2]"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-base font-bold tabular-nums text-[#161618] min-w-[64px] text-right">
                          ₹{item.product.price * item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id, item.selectedPortion)}
                          aria-label={`Remove ${item.product.name}`}
                          className="p-2 text-[#6B6B73] hover:text-[#D12525] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-black/8">
                <h2 className="font-display text-2xl font-bold uppercase text-[#161618] mb-5">
                  Bill Summary
                </h2>

                <form onSubmit={handleApplyCoupon} className="mb-5">
                  <label htmlFor="coupon-code" className="block text-xs font-semibold text-[#6B6B73] mb-1.5">
                    Promo Code (Try KING20 or FRESH10)
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag
                        className="w-3.5 h-3.5 text-[#6B6B73] absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        id="coupon-code"
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="KING20"
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-black/15 text-xs uppercase font-semibold focus:outline-none focus:border-[#D12525]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-lg bg-[#161618] hover:bg-black text-white text-xs font-bold uppercase transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {couponMessage && (
                    <p className="mt-1.5 text-xs font-medium text-[#D12525]">{couponMessage}</p>
                  )}
                </form>

                <div className="space-y-3 text-sm border-t border-black/8 pt-4">
                  <div className="flex justify-between">
                    <span className="text-[#6B6B73]">Item Subtotal</span>
                    <span className="font-semibold tabular-nums">₹{cartSubtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span className="tabular-nums">-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#6B6B73]">Express Delivery</span>
                    <span className="font-semibold tabular-nums">
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B6B73]">Restaurant GST (5%)</span>
                    <span className="font-semibold tabular-nums">₹{gst}</span>
                  </div>
                  <div className="pt-3 border-t border-black/10 flex justify-between items-baseline">
                    <span className="font-bold text-[#161618]">Grand Total</span>
                    <span className="text-2xl font-extrabold text-[#D12525] tabular-nums">
                      ₹{total}
                    </span>
                  </div>
                </div>

                <Link
                  to={`/checkout${appliedCoupon ? `?coupon=${appliedCoupon.code}` : ''}`}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-bold uppercase tracking-wide transition-colors"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/shop"
                  className="mt-3 block text-center text-xs font-semibold text-[#6B6B73] hover:text-[#161618]"
                >
                  Continue Adding Dishes
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
