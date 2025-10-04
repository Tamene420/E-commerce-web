import React from "react";

export default function PaymentForm({ data, onChange }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          value={data.cardName || ""}
          onChange={(e) => onChange({ cardName: e.target.value })}
          placeholder="Name on card"
          className="rounded-md border p-2 bg-transparent"
        />
        <input
          value={data.cardNumber || ""}
          onChange={(e) => onChange({ cardNumber: e.target.value })}
          placeholder="Card number 4242 4242 4242 4242"
          className="rounded-md border p-2 bg-transparent"
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <input
          value={data.exp || ""}
          onChange={(e) => onChange({ exp: e.target.value })}
          placeholder="MM/YY"
          className="rounded-md border p-2 bg-transparent"
        />
        <input
          value={data.cvc || ""}
          onChange={(e) => onChange({ cvc: e.target.value })}
          placeholder="CVC"
          className="rounded-md border p-2 bg-transparent"
        />
        <input
          value={data.zip || ""}
          onChange={(e) => onChange({ zip: e.target.value })}
          placeholder="ZIP"
          className="rounded-md border p-2 bg-transparent"
        />
      </div>
      <p className="text-sm opacity-70">
        Test mode: use 4242 4242 4242 4242, any future date, any CVC.
      </p>
    </div>
  );
}
