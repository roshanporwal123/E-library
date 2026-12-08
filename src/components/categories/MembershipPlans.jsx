import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// NOTE: Prices are placeholders. Update them to match your library's fee structure.
const PLANS = [
  {
    id: "student",
    name: "Student",
    icon: "🎓",
    tagline: "Perfect for everyday learners",
    monthly: 99,
    yearly: 999,
    featured: false,
    features: [
      "Issue up to 3 books at a time",
      "14-day borrowing period",
      "Access to the digital catalogue",
      "Reading room access",
      "Online book reservation",
    ],
  },
  {
    id: "faculty",
    name: "Faculty",
    icon: "👩‍🏫",
    tagline: "Built for teachers and researchers",
    monthly: 199,
    yearly: 1799,
    featured: true,
    features: [
      "Issue up to 10 books at a time",
      "30-day borrowing period",
      "Access to e-books and journals",
      "Priority book reservation",
      "Group study room booking",
      "Extended reading hours",
    ],
  },
  {
    id: "public",
    name: "Public",
    icon: "🌍",
    tagline: "Open to every reader",
    monthly: 299,
    yearly: 2799,
    featured: false,
    features: [
      "Issue up to 2 books at a time",
      "14-day borrowing period",
      "Reading room access",
      "Digital catalogue access",
    ],
  },
];

/** Counts a number up/down smoothly whenever `value` changes. */
function AnimatedPrice({ value }) {
  const textRef = useRef(null);
  const counter = useRef({ n: 0 });
  const hasStarted = useRef(false);

  useEffect(() => {
    const el = textRef.current;
    const render = () => {
      el.textContent = Math.round(counter.current.n).toLocaleString("en-IN");
    };
    const animate = () =>
      gsap.to(counter.current, {
        n: value,
        duration: 1.1,
        ease: "power3.out",
        onUpdate: render,
      });

    render();

    // First run: wait until the price scrolls into view
    if (!hasStarted.current) {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => {
          hasStarted.current = true;
          animate();
        },
      });
      return () => trigger.kill();
    }

    const tween = animate();
    return () => tween.kill();
  }, [value]);

  return <span ref={textRef}>0</span>;
}

export default function MembershipPlans() {
  const sectionRef = useRef(null);
  const [billing, setBilling] = useState("monthly");
  const isYearly = billing === "yearly";

  // Entrance + looping animations
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".plans-header > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".plans-header", start: "top 85%" },
      });

      gsap
        .timeline({
          scrollTrigger: { trigger: ".plans-grid", start: "top 80%" },
        })
        .from(".plan-card", {
          y: 90,
          opacity: 0,
          rotationX: -18,
          transformPerspective: 900,
          duration: 0.9,
          stagger: 0.18,
          ease: "back.out(1.4)",
        })
        .from(
          ".plan-feature",
          {
            x: -18,
            opacity: 0,
            duration: 0.45,
            stagger: 0.05,
            ease: "power2.out",
          },
          "-=0.5"
        );

      // "Most Popular" badge pulse
      gsap.to(".popular-badge", {
        scale: 1.08,
        duration: 0.9,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      // Featured card glow
      gsap.to(".plan-featured", {
        boxShadow: "0 25px 70px rgba(251,191,36,0.45)",
        duration: 1.6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      // Floating background blobs
      gsap.utils.toArray(".plan-blob").forEach((blob, i) => {
        gsap.to(blob, {
          y: i % 2 === 0 ? -40 : 40,
          x: i % 2 === 0 ? 30 : -30,
          duration: 5 + i * 1.5,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Small pop animation when the billing period changes
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".plan-period",
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: "power2.out" }
      );
      gsap.fromTo(
        ".save-badge",
        { scale: 0.7 },
        { scale: 1, duration: 0.5, ease: "back.out(3)" }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [billing]);

  // 3D tilt on hover (skipped for touch input)
  const handlePointerMove = (e) => {
    if (e.pointerType === "touch") return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotationY: x * 10,
      rotationX: -y * 10,
      y: -8,
      transformPerspective: 900,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handlePointerLeave = (e) => {
    gsap.to(e.currentTarget, {
      rotationX: 0,
      rotationY: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.6)",
      overwrite: "auto",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden rounded-3xl bg-white px-4 py-16 shadow-sm"
    >
      {/* Decorative blobs */}
      <div className="plan-blob pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="plan-blob pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-amber-200/50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <header className="plans-header mb-10 text-center">
          <span className="inline-block rounded-full bg-navy-900 px-4 py-1 text-xs font-semibold tracking-widest text-amber-300">
            MEMBERSHIP
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 md:text-5xl">
            Choose Your Membership Plan
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            Flexible plans for students, faculty, and the community. Upgrade or
            cancel at any time.
          </p>

          {/* Billing toggle
          <div className="mt-6 inline-flex items-center gap-3">
            <div className="relative inline-flex rounded-full bg-slate-100 p-1">
              <span
                className="absolute inset-y-1 w-1/2 rounded-full bg-navy-900 shadow transition-transform duration-300 ease-out"
                style={{ transform: isYearly ? "translateX(100%)" : "translateX(0)" }}
              />
              {["monthly", "yearly"].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setBilling(option)}
                  className={`relative z-10 w-28 rounded-full py-2 text-sm font-semibold capitalize transition-colors ${
                    billing === option ? "text-white" : "text-slate-600"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <span className="save-badge rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              Save up to 25%
            </span>
          </div> */}
          {/* Billing toggle */}
        <div className="mt-6 flex flex-col items-center gap-3 sm:inline-flex sm:flex-row">
        <div className="relative inline-flex rounded-full bg-slate-100 p-1">
       <span
       className="absolute inset-y-1 w-1/2 rounded-full bg-navy-900 shadow transition-transform duration-300 ease-out"
       style={{ transform: isYearly ? "translateX(100%)" : "translateX(0)" }}
       />
      {["monthly", "yearly"].map((option) => (
       <button
        key={option}
        type="button"
        onClick={() => setBilling(option)}
        className={`relative z-10 w-24 rounded-full py-2 text-sm font-semibold capitalize transition-colors sm:w-28 ${
          billing === option ? "text-white" : "text-slate-600"
        }`}
       >
        {option}
      </button>
      ))}
     </div>
     <span className="save-badge whitespace-nowrap rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
         Save up to 25%
     </span>
     </div>
      </header>

        {/* Plans */}
        <div className="plans-grid grid items-stretch gap-6 md:grid-cols-3">
          {PLANS.map((plan) => {
            const price = isYearly ? plan.yearly : plan.monthly;
            const featured = plan.featured;

            return (
              <div
                key={plan.id}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className={`plan-card relative flex flex-col rounded-3xl p-8 will-change-transform ${
                  featured
                    ? "plan-featured bg-navy-900 text-white md:-translate-y-4"
                    : "border border-slate-200 bg-white text-navy-900 shadow-lg"
                }`}
              >
                {featured && (
                  <span className="popular-badge absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-4 py-1 text-xs font-bold text-navy-900 shadow">
                    ⭐ MOST POPULAR
                  </span>
                )}

                <div className="text-4xl">{plan.icon}</div>
                <h3 className="mt-3 font-serif text-2xl font-bold">{plan.name}</h3>
                <p className={`mt-1 text-sm ${featured ? "text-blue-200" : "text-slate-500"}`}>
                  {plan.tagline}
                </p>

                {/* Price */}
                <div className="mt-6 flex items-end gap-1">
                  <span className="text-2xl font-semibold">₹</span>
                  <span className="text-5xl font-extrabold leading-none">
                    <AnimatedPrice value={price} />
                  </span>
                  <span
                    className={`plan-period pb-1 text-sm ${
                      featured ? "text-blue-200" : "text-slate-500"
                    }`}
                  >
                    / {isYearly ? "year" : "month"}
                  </span>
                </div>

                {/* Features */}
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="plan-feature flex items-start gap-2 text-sm">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          featured ? "bg-amber-400 text-navy-900" : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        ✓
                      </span>
                      <span className={featured ? "text-blue-50" : "text-slate-700"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className={`mt-8 block rounded-full py-3 text-center font-semibold transition hover:scale-105 ${
                    featured
                      ? "bg-amber-400 text-navy-900 hover:bg-amber-300"
                      : "bg-navy-900 text-white hover:bg-navy-700"
                  }`}
                >
                  Get {plan.name} Plan
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}