import React from "react";
import useCartStore from "../store/cartStore";
import useUser from "../store/userStore";
import ProgressBar from "../components/ProgressBar";
import PaymentForm from "../components/PaymentForm";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Checkout() {
  const { items, subtotal, shippingEstimate, clear } = useCartStore();
  const user = useUser();
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1); // 1-Shipping 2-Payment 3-Review
  const [shipping, setShipping] = React.useState({
    name: "",
    email: "",
    address: "",
    city: "",
    country: "",
    phone: "",
  });
  const [payment, setPayment] = React.useState({
    cardNumber: "",
    exp: "",
    cvc: "",
    zip: "",
    cardName: "",
  });

  const total = subtotal() + (items.length ? shippingEstimate : 0);
  // Basic validators to prevent proceeding without filling forms
  const validateShipping = () => {
    const required = [
      shipping.name?.trim(),
      shipping.email?.trim(),
      shipping.address?.trim(),
      shipping.city?.trim(),
      shipping.country?.trim(),
      shipping.phone?.trim(),
    ];
    if (required.some((v) => !v)) {
      toast.error("Please complete all shipping fields");
      return false;
    }
    const emailOk = /\S+@\S+\.\S+/.test(shipping.email);
    if (!emailOk) {
      toast.error("Enter a valid email address");
      return false;
    }
    const phoneOk = /[0-9]{7,}/.test(shipping.phone.replace(/[^0-9]/g, ""));
    if (!phoneOk) {
      toast.error("Enter a valid phone number");
      return false;
    }
    return true;
  };

  const validatePayment = () => {
    const required = [
      payment.cardName?.trim(),
      payment.cardNumber?.replace(/\s+/g, "").trim(),
      payment.exp?.trim(),
      payment.cvc?.trim(),
      payment.zip?.trim(),
    ];
    if (required.some((v) => !v)) {
      toast.error("Please complete all payment fields");
      return false;
    }
    const num = payment.cardNumber.replace(/\s+/g, "");
    if (!/^\d{12,19}$/.test(num)) {
      toast.error("Enter a valid card number");
      return false;
    }
    const expOk = /^(0[1-9]|1[0-2])\/(\d{2})$/.test(payment.exp);
    if (!expOk) {
      toast.error("Enter expiration as MM/YY");
      return false;
    }
    if (!/^\d{3,4}$/.test(payment.cvc)) {
      toast.error("Enter a valid CVC");
      return false;
    }
    return true;
  };

  const next = () => {
    setStep((s) => {
      if (s === 1) {
        if (!validateShipping()) return s;
      }
      if (s === 2) {
        if (!validatePayment()) return s;
      }
      return Math.min(3, s + 1);
    });
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  const pay = async () => {
    if (!items.length) {
      toast.error("Your cart is empty");
      return;
    }
    // Safety: ensure forms are valid before paying
    if (!validateShipping()) return;
    if (!validatePayment()) return;
    toast.loading("Processing payment...", { id: "pay" });
    await new Promise((r) => setTimeout(r, 1500)); // simulate stripe
    toast.success("Payment successful!", { id: "pay" });
    const orderId = Math.random().toString(36).slice(2, 10).toUpperCase();
    const order = {
      id: orderId,
      items,
      shipping,
      total,
      date: new Date().toISOString(),
    };
    user.addOrder(order);
    clear();
    navigate(`/order/${orderId}`);
  };

  return (
    <div>
      <ProgressBar step={step} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {step === 1 && (
            <section className="space-y-3">
              <h3 className="text-lg font-semibold">Shipping Info</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  value={shipping.name}
                  onChange={(e) =>
                    setShipping({ ...shipping, name: e.target.value })
                  }
                  placeholder="Full name"
                  className="rounded-md border p-2 bg-transparent"
                  required
                />
                <input
                  value={shipping.email}
                  onChange={(e) =>
                    setShipping({ ...shipping, email: e.target.value })
                  }
                  placeholder="Email"
                  className="rounded-md border p-2 bg-transparent"
                  required
                />
                <input
                  value={shipping.address}
                  onChange={(e) =>
                    setShipping({ ...shipping, address: e.target.value })
                  }
                  placeholder="Address"
                  className="rounded-md border p-2 bg-transparent md:col-span-2"
                  required
                />
                <input
                  value={shipping.city}
                  onChange={(e) =>
                    setShipping({ ...shipping, city: e.target.value })
                  }
                  placeholder="City"
                  className="rounded-md border p-2 bg-transparent"
                  required
                />
                <input
                  value={shipping.country}
                  onChange={(e) =>
                    setShipping({ ...shipping, country: e.target.value })
                  }
                  placeholder="Country"
                  className="rounded-md border p-2 bg-transparent"
                  required
                />
                <input
                  value={shipping.phone}
                  onChange={(e) =>
                    setShipping({ ...shipping, phone: e.target.value })
                  }
                  placeholder="Phone"
                  className="rounded-md border p-2 bg-transparent"
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={next}
                  className="rounded-md bg-sky-600 text-white px-4 py-2"
                >
                  Continue
                </button>
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="space-y-3">
              <h3 className="text-lg font-semibold">Payment Details</h3>
              <PaymentForm
                data={payment}
                onChange={(p) => setPayment((prev) => ({ ...prev, ...p }))}
              />
              <div className="flex justify-between">
                <button onClick={back} className="rounded-md border px-4 py-2">
                  Back
                </button>
                <button
                  onClick={next}
                  className="rounded-md bg-sky-600 text-white px-4 py-2"
                >
                  Review
                </button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="space-y-3">
              <h3 className="text-lg font-semibold">Review Order</h3>
              <div className="space-y-2">
                {items.map((i) => (
                  <div
                    key={i.key}
                    className="flex justify-between border rounded-lg p-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={i.image}
                        className="w-14 h-14 object-cover rounded"
                      />
                      <div>
                        <div className="font-medium line-clamp-1">
                          {i.title}
                        </div>
                        {i.variant && (
                          <div className="text-xs opacity-70">
                            {i.variant.size} / {i.variant.color}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="font-semibold">
                      {i.qty} × ${i.price.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <button onClick={back} className="rounded-md border px-4 py-2">
                  Back
                </button>
                <button
                  onClick={pay}
                  className="rounded-md bg-emerald-600 text-white px-4 py-2"
                >
                  Pay Now
                </button>
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-3">
          <h3 className="text-lg font-semibold">Order Summary</h3>
          <div className="border rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>${subtotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Est. Shipping</span>
              <span>
                {items.length ? `$${shippingEstimate.toFixed(2)}` : "—"}
              </span>
            </div>
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
