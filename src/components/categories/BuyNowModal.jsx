// import { useEffect, useState } from "react";

// export default function BuyNowModal({ book, onClose }) {
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     address: "",
//     quantity: 1,
//     payment: "cod",
//   });
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);

//   // Esc dabane par band + background scroll lock
//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     document.body.style.overflow = "hidden";
//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = "";
//     };
//   }, [onClose]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((f) => ({ ...f, [name]: value }));
//   };

//   const qty = Math.max(1, Number(form.quantity) || 1);
//   const total = (book.price || 0) * qty;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!form.name.trim() || !form.address.trim()) {
//       return setError("Naam aur address zaroori hai.");
//     }
//     if (!/^[6-9]\d{9}$/.test(form.phone)) {
//       return setError("Sahi 10 digit ka mobile number daalein.");
//     }

//     try {
//       setSubmitting(true);
//       const res = await fetch("/api/orders", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           bookId: book._id,
//           quantity: qty,
//           total,
//           customerName: form.name.trim(),
//           phone: form.phone,
//           address: form.address.trim(),
//           paymentMethod: form.payment,
//         }),
//       });
//       if (!res.ok) {
//         const data = await res.json().catch(() => ({}));
//         throw new Error(data.message || "Order place nahi ho paya.");
//       }
//       setSuccess(true);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const inputCls =
//     "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#d4a84f] focus:ring-1 focus:ring-[#d4a84f]";

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
//       onClick={onClose}
//     >
//       <div
//         className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-[#faf6ee] p-6 shadow-2xl"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <button
//           onClick={onClose}
//           aria-label="Close"
//           className="absolute right-4 top-3 text-2xl text-gray-500 hover:text-[#0f2a5c]"
//         >
//           ×
//         </button>

//         {success ? (
//           <div className="py-8 text-center">
//             <div className="text-5xl mb-3">✅</div>
//             <h3 className="font-serif text-2xl font-bold text-[#0f2a5c]">
//               Order place ho gaya!
//             </h3>
//             <p className="mt-2 text-sm text-gray-600">
//               "{book.title}" ke liye aapka order mil gaya hai.
//             </p>
//             <button
//               onClick={onClose}
//               className="mt-6 rounded-full bg-[#0f2a5c] px-6 py-2 text-white hover:bg-[#1a3a7a] transition"
//             >
//               Close
//             </button>
//           </div>
//         ) : (
//           <>
//             <div className="flex gap-4 border-b border-[#e6dcc6] pb-4">
//               <img
//                 src={book.coverImage || "/placeholder-book.png"}
//                 alt={book.title}
//                 className="h-28 w-20 rounded-md object-cover shadow"
//               />
//               <div>
//                 <h3 className="font-serif text-lg font-bold leading-tight text-[#0f2a5c]">
//                   {book.title}
//                 </h3>
//                 <p className="text-xs text-gray-500 mt-1">{book.author}</p>
//                 <p className="mt-2 font-bold text-[#0f2a5c]">₹{book.price}</p>
//               </div>
//             </div>

//             <form onSubmit={handleSubmit} className="mt-4 space-y-3">
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="Full Name"
//                 className={inputCls}
//               />
//               <input
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 placeholder="Mobile number"
//                 inputMode="numeric"
//                 maxLength={10}
//                 className={inputCls}
//               />
//               <textarea
//                 name="address"
//                 value={form.address}
//                 onChange={handleChange}
//                 placeholder="Delivery address"
//                 rows={3}
//                 className={inputCls}
//               />

//               <div className="flex gap-3">
//                 <div className="w-24">
//                   <label className="text-xs text-gray-600">Quantity</label>
//                   <input
//                     type="number"
//                     min="1"
//                     max="10"
//                     name="quantity"
//                     value={form.quantity}
//                     onChange={handleChange}
//                     className={inputCls}
//                   />
//                 </div>
//                 <div className="flex-1">
//                   <label className="text-xs text-gray-600">Payment</label>
//                   <select
//                     name="payment"
//                     value={form.payment}
//                     onChange={handleChange}
//                     className={inputCls}
//                   >
//                     <option value="cod">Cash on Delivery</option>
//                     <option value="upi">UPI</option>
//                     <option value="card">Card</option>
//                   </select>
//                 </div>
//               </div>

//               {error && <p className="text-sm text-red-600">{error}</p>}

//               <div className="flex items-center justify-between border-t border-[#e6dcc6] pt-4">
//                 <span className="text-sm text-gray-600">
//                   Total:{" "}
//                   <b className="text-lg text-[#0f2a5c]">₹{total}</b>
//                 </span>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="rounded-full bg-[#d4a84f] px-6 py-2 font-semibold text-white hover:bg-[#b8862b] transition disabled:opacity-60"
//                 >
//                   {submitting ? "Placing..." : "Place Order"}
//                 </button>
//               </div>
//             </form>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

export default function BuyNowModal({ book, onClose }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    quantity: 1,
    payment: "cod",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Esc dabane par band + background scroll lock
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const qty = Math.max(1, Number(form.quantity) || 1);
  const total = (book.price || 0) * qty;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.address.trim()) {
      return setError("Naam aur address zaroori hai.");
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      return setError("Sahi 10 digit ka mobile number daalein.");
    }

    const payload = {
      bookId: book._id,
      quantity: qty,
      name: form.name.trim(),
      phone: form.phone,
      address: form.address.trim(),
      paymentMethod: form.payment,
    };

    try {
      setSubmitting(true);

      // ---------- Cash on Delivery ----------
      if (form.payment === "cod") {
        const res = await fetch("/api/payment/cod", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || "Order place nahi ho paya.");
        setSuccess(true);
        setSubmitting(false);
        return;
      }

      // ---------- Online payment (Razorpay) ----------
      const loaded = await loadRazorpay();
      if (!loaded) throw new Error("Razorpay load nahi hua, internet check karein.");

      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Order place nahi ho paya.");

      const rzp = new window.Razorpay({
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        order_id: data.razorpayOrderId,
        name: "E-Library",
        description: book.title,
        prefill: { name: payload.name, contact: payload.phone },
        theme: { color: "#d4a84f" },
        handler: async (response) => {
          try {
            const v = await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderId: data.orderId, ...response }),
            });
            const vd = await v.json().catch(() => ({}));
            if (v.ok && vd.success) setSuccess(true);
            else setError(vd.message || "Payment verify nahi ho paya.");
          } catch {
            setError("Verification mein problem aayi.");
          } finally {
            setSubmitting(false);
          }
        },
        modal: { ondismiss: () => setSubmitting(false) },
      });

      rzp.on("payment.failed", (r) => {
        setError(r.error?.description || "Payment fail ho gaya.");
        setSubmitting(false);
      });
      rzp.open();
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#d4a84f] focus:ring-1 focus:ring-[#d4a84f]";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-[#faf6ee] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-3 text-2xl text-gray-500 hover:text-[#0f2a5c]"
        >
          ×
        </button>

        {success ? (
          <div className="py-8 text-center">
            <div className="text-5xl mb-3">✅</div>
            <h3 className="font-serif text-2xl font-bold text-[#0f2a5c]">
              Your order has been placed successfully!
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Your order for "{book.title}" has been placed.
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-[#0f2a5c] px-6 py-2 text-white hover:bg-[#1a3a7a] transition"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="flex gap-4 border-b border-[#e6dcc6] pb-4">
              <img
                src={book.coverImage || "/placeholder-book.png"}
                alt={book.title}
                className="h-28 w-20 rounded-md object-cover shadow"
              />
              <div>
                <h3 className="font-serif text-lg font-bold leading-tight text-[#0f2a5c]">
                  {book.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{book.author}</p>
                <p className="mt-2 font-bold text-[#0f2a5c]">₹{book.price}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className={inputCls}
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Mobile number"
                inputMode="numeric"
                maxLength={10}
                className={inputCls}
              />
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Delivery address"
                rows={3}
                className={inputCls}
              />

              <div className="flex gap-3">
                <div className="w-24">
                  <label className="text-xs text-gray-600">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    className={inputCls}
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-600">Payment</label>
                  <select
                    name="payment"
                    value={form.payment}
                    onChange={handleChange}
                    className={inputCls}
                  >
                    <option value="cod">Cash on Delivery</option>
                    <option value="online">Online (UPI / Card / Netbanking)</option>
                  </select>
                </div>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <div className="flex items-center justify-between border-t border-[#e6dcc6] pt-4">
                <span className="text-sm text-gray-600">
                  Total: <b className="text-lg text-[#0f2a5c]">₹{total}</b>
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full bg-[#d4a84f] px-6 py-2 font-semibold text-white hover:bg-[#b8862b] transition disabled:opacity-60"
                >
                  {submitting
                    ? "Please wait..."
                    : form.payment === "cod"
                    ? "Place Order"
                    : "Pay Now"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}