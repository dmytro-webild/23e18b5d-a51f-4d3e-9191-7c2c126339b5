import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/utils/useCart";
import { X, ShoppingBag, Trash2, Upload, CheckCircle2, Globe, ShieldCheck, ArrowRight } from "lucide-react";

export default function CartDrawer() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    orderConfirmation,
    setOrderConfirmation,
  } = useCart();

  const [checkoutData, setCheckoutData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    apt: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCheckoutData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const orderId = `HTR-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmitting(false);
      setIsCheckoutOpen(false);
      setOrderConfirmation(orderId);
      clearCart();
    }, 800);
  };

  return (
    <>
      {/* Shopping Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md h-full bg-card text-card-foreground border-l border-border shadow-2xl flex flex-col z-10 overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-border bg-background">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-accent" />
                  <h3 className="font-heading text-xl uppercase tracking-wider">Your Rug Cart</h3>
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-accent/20 text-accent font-semibold">
                    {items.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  aria-label="Close Cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-heading text-lg uppercase">Your cart is empty</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Select a rug category & size, or upload your artwork to start a custom order.
                      </p>
                    </div>
                    <a
                      href="#customizer"
                      onClick={() => setIsCartOpen(false)}
                      className="btn-primary mt-2 inline-flex items-center gap-2"
                    >
                      <span>Create Custom Rug</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-border bg-background/50 space-y-3 relative group"
                    >
                      <div className="flex gap-3">
                        {item.imagePreview ? (
                          <img
                            src={item.imagePreview}
                            alt="Uploaded rug reference"
                            className="w-16 h-16 rounded-lg object-cover border border-border bg-black/20 shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-lg bg-accent/10 border border-accent/20 flex flex-col items-center justify-center text-accent shrink-0">
                            <Upload className="w-6 h-6" />
                            <span className="text-[9px] font-mono uppercase mt-0.5">Design</span>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-heading text-base uppercase leading-tight truncate">{item.category}</h4>
                          <p className="text-xs font-mono text-accent font-medium mt-0.5">{item.size}</p>
                          {item.imageName && (
                            <p className="text-xs text-muted-foreground truncate mt-1 flex items-center gap-1">
                              <Upload className="w-3 h-3 text-muted-foreground shrink-0" />
                              <span className="truncate">{item.imageName}</span>
                            </p>
                          )}
                          {item.notes && (
                            <p className="text-xs text-muted-foreground line-clamp-1 italic mt-0.5">"{item.notes}"</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-border/50 text-xs">
                        <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center rounded hover:bg-background text-foreground transition-colors font-bold"
                          >
                            -
                          </button>
                          <span className="w-4 text-center font-mono font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center rounded hover:bg-background text-foreground transition-colors font-bold"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-mono text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md border border-border">
                            {item.price}
                          </span>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer / Checkout CTA */}
              {items.length > 0 && (
                <div className="p-5 border-t border-border bg-background space-y-3">
                  <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 text-xs text-accent-foreground space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-foreground">
                      <ShieldCheck className="w-4 h-4 text-accent" />
                      <span>Pricing & Quotes Notice</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-[11px]">
                      Prices are kept editable for business setup. When you submit your order, our master tufter will review your artwork upload and send your final quote & payment link directly!
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="btn-primary w-full py-3 justify-center text-sm font-semibold uppercase tracking-wider flex items-center gap-2"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-card text-card-foreground rounded-2xl border border-border shadow-2xl overflow-hidden my-8 z-10"
            >
              <div className="flex items-center justify-between p-6 border-b border-border bg-background">
                <div>
                  <h3 className="font-heading text-2xl uppercase tracking-wide">Secure Order Checkout</h3>
                  <p className="text-xs text-muted-foreground font-mono mt-0.5">
                    H-Town Rugs • Handcrafted Tufted & Custom Logo Rugs
                  </p>
                </div>
                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
                {/* Order Summary Preview */}
                <div className="p-4 rounded-xl bg-background border border-border space-y-3">
                  <h4 className="font-heading text-sm uppercase text-accent font-semibold flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Order Items ({items.length})</span>
                  </h4>
                  <div className="divide-y divide-border/40">
                    {items.map((item) => (
                      <div key={item.id} className="py-2 first:pt-0 last:pb-0 flex justify-between items-center text-xs">
                        <div>
                          <span className="font-bold uppercase">{item.category}</span>
                          <span className="text-muted-foreground ml-2 font-mono">({item.size})</span>
                          {item.imageName && <p className="text-[11px] text-muted-foreground">Artwork: {item.imageName}</p>}
                        </div>
                        <span className="font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer Contact Info */}
                <div className="space-y-4">
                  <h4 className="font-heading text-base uppercase border-b border-border pb-2">
                    1. Customer Contact Details
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase mb-1">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={checkoutData.fullName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase mb-1">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={checkoutData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-mono uppercase mb-1">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        name="phone"
                        value={checkoutData.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (713) 555-0199"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-2">
                    <h4 className="font-heading text-base uppercase">2. Shipping Address (Worldwide Delivery)</h4>
                    <span className="text-xs font-mono text-accent flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5" />
                      <span>Worldwide</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-mono uppercase mb-1">Street Address *</label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={checkoutData.address}
                        onChange={handleInputChange}
                        placeholder="1234 Main Street"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase mb-1">Apartment, Suite, etc. (Optional)</label>
                      <input
                        type="text"
                        name="apt"
                        value={checkoutData.apt}
                        onChange={handleInputChange}
                        placeholder="Apt 4B"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase mb-1">City *</label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={checkoutData.city}
                        onChange={handleInputChange}
                        placeholder="Houston"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase mb-1">State / Province *</label>
                      <input
                        type="text"
                        name="state"
                        required
                        value={checkoutData.state}
                        onChange={handleInputChange}
                        placeholder="TX"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase mb-1">ZIP / Postal Code *</label>
                      <input
                        type="text"
                        name="zip"
                        required
                        value={checkoutData.zip}
                        onChange={handleInputChange}
                        placeholder="77002"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-mono uppercase mb-1">Country *</label>
                      <select
                        name="country"
                        value={checkoutData.country}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Australia">Australia</option>
                        <option value="Germany">Germany</option>
                        <option value="France">France</option>
                        <option value="Japan">Japan</option>
                        <option value="Worldwide">Other International (Worldwide)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Submit Order Notice */}
                <div className="p-4 rounded-xl bg-muted/60 border border-border text-xs space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-foreground">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    <span>Order & Payment Notice</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-[11px]">
                    This custom order will be placed into our pending review queue. Product pricing is left editable for shop setup. H-Town Rugs will review your design upload and send your invoice, price breakdown, and online payment link to <strong className="text-foreground">{checkoutData.email || "your email"}</strong>.
                  </p>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setIsCheckoutOpen(false)}
                    className="px-5 py-2.5 rounded-lg border border-border font-mono text-xs uppercase hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary py-2.5 px-6 uppercase text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Processing Order...</span>
                    ) : (
                      <>
                        <span>Submit Custom Order</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Order Confirmation Modal */}
      <AnimatePresence>
        {orderConfirmation && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOrderConfirmation(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-card text-card-foreground rounded-2xl border border-border shadow-2xl p-6 sm:p-8 space-y-6 z-10 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent/40 text-accent flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                  Order Request Received
                </span>
                <h3 className="font-heading text-2xl uppercase mt-3">Thank You for Your Order!</h3>
                <p className="text-xs font-mono text-muted-foreground mt-1">
                  Order Reference: <strong className="text-foreground">{orderConfirmation}</strong>
                </p>
              </div>

              <div className="p-4 rounded-xl bg-background border border-border text-left text-xs space-y-2">
                <h4 className="font-heading uppercase text-accent font-semibold">What happens next?</h4>
                <ol className="list-decimal list-inside text-muted-foreground space-y-1.5 leading-relaxed text-[11px]">
                  <li>Our tufting team will review your custom category, size selection, and uploaded artwork.</li>
                  <li>We will calculate yarn requirements and detail density for your rug.</li>
                  <li>You will receive an email with your custom price quote and online payment link to confirm production!</li>
                </ol>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setOrderConfirmation(null)}
                  className="btn-primary w-full py-3 justify-center uppercase font-mono text-xs tracking-wider"
                >
                  Back to H-Town Rugs
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
