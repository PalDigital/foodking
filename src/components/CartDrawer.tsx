import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FoodImage } from './FoodImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!isCartOpen) return null;

  const freeDeliveryThreshold = 499;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - cartSubtotal);
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeDeliveryThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-black/8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D12525]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#161618]">
              Your Order ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart drawer"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#6B6B73] hover:text-[#161618] hover:bg-[#F7F5F2] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="px-6 py-3 bg-[#F7F5F2] border-b border-black/5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#1A1A1A] mb-2">
            <Truck className="w-4 h-4 text-[#D12525] shrink-0" aria-hidden="true" />
            {remainingForFree === 0 && cartSubtotal > 0 ? (
              <span>You unlocked free express delivery on this order.</span>
            ) : (
              <span>
                Add <strong className="tabular-nums text-[#D12525]">₹{remainingForFree}</strong> more for free express delivery
              </span>
            )}
          </div>
          <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
            <div
              className="h-full bg-[#D12525] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-[#F7F5F2] flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-[#6B6B73]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#161618] mb-1">
                Your cart is empty
              </h3>
              <p className="text-sm text-[#6B6B73] max-w-xs mb-6">
                Explore crispy fried chicken, double smash burgers, and wood-fired pizzas made fresh to order.
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="px-6 py-3 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-semibold transition-colors"
              >
                Browse Food Menu
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-black/8">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedPortion}`}
                  className="py-4 flex gap-4 items-start"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    onClick={closeCart}
                    className="w-20 h-20 rounded-lg overflow-hidden bg-[#F7F5F2] shrink-0"
                  >
                    <FoodImage
                      src={item.product.image}
                      alt={item.product.name}
                      focalClass={item.product.focalClass}
                      className="w-full h-full"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={closeCart}
                        className="text-sm font-bold text-[#161618] hover:text-[#D12525] transition-colors truncate"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.selectedPortion)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#6B6B73] hover:text-[#D12525] p-1 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6B6B73] mt-0.5">{item.selectedPortion}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-black/12 rounded-lg overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedPortion, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#161618] hover:bg-[#F7F5F2] transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold tabular-nums text-[#161618]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedPortion, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#161618] hover:bg-[#F7F5F2] transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-bold tabular-nums text-[#161618]">
                        ₹{item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-black/8 bg-[#F7F5F2]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-[#6B6B73]">Subtotal</span>
              <span className="text-xl font-bold tabular-nums text-[#161618]">₹{cartSubtotal}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={closeCart}
                className="px-4 py-3 rounded-lg border border-[#161618]/20 bg-white text-[#161618] hover:bg-black/5 text-sm font-semibold text-center transition-colors"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-sm font-semibold text-center transition-colors"
              >
                Checkout
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
