import React, { useState, useRef, useCallback } from "react";
import { ShoppingBag, Backpack, Coffee, Flashlight, Wrench, Droplet, UtensilsCrossed, Plus, Check } from "lucide-react";

const INK = "#1F2E23";
const CANVAS = "#F6F3EC";
const CARD = "#FFFFFF";
const RUST = "#C9603A";
const MUSTARD = "#D9A441";
const LINE = "#DAD4C4";

const PRODUCTS = [
  { id: "p1", sku: "FS-014", name: "Canvas field duffel", price: 128, Icon: Backpack },
  { id: "p2", sku: "FS-027", name: "Enamel camp mug", price: 22, Icon: Coffee },
  { id: "p3", sku: "FS-033", name: "Trail lantern", price: 46, Icon: Flashlight },
  { id: "p4", sku: "FS-041", name: "Steel multi-tool", price: 38, Icon: Wrench },
  { id: "p5", sku: "FS-052", name: "Insulated bottle", price: 34, Icon: Droplet },
  { id: "p6", sku: "FS-066", name: "Camp cutlery set", price: 19, Icon: UtensilsCrossed },
];

function FlyingIcon({ flight, onDone }) {
  const ref = useRef(null);

  const setRef = useCallback(
    (node) => {
      if (!node || ref.current) return;
      ref.current = node;

      const { startRect, endRect } = flight;
      const startX = startRect.left + startRect.width / 2 - 18;
      const startY = startRect.top + startRect.height / 2 - 18;
      const endX = endRect.left + endRect.width / 2 - 18;
      const endY = endRect.top + endRect.height / 2 - 18;

      const dx = endX - startX;
      const dy = endY - startY;
      const arcLift = Math.min(160, Math.max(60, Math.abs(dx) * 0.35));

      const anim = node.animate(
        [
          { transform: `translate(${startX}px, ${startY}px) scale(1) rotate(0deg)`, opacity: 1, offset: 0 },
          {
            transform: `translate(${startX + dx * 0.5}px, ${startY + dy * 0.5 - arcLift}px) scale(0.85) rotate(${dx > 0 ? 25 : -25}deg)`,
            opacity: 1,
            offset: 0.55,
          },
          {
            transform: `translate(${endX}px, ${endY}px) scale(0.35) rotate(${dx > 0 ? 45 : -45}deg)`,
            opacity: 0.4,
            offset: 1,
          },
        ],
        { duration: 650, easing: "cubic-bezier(0.32, 0.1, 0.3, 1)", fill: "forwards" }
      );

      anim.onfinish = () => onDone(flight.id);
    },
    [flight, onDone]
  );

  const { Icon } = flight;

  return (
    <div
      ref={setRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 36,
        height: 36,
        zIndex: 60,
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: CARD,
        borderRadius: 8,
        border: `1px solid ${LINE}`,
      }}
    >
      <Icon size={18} color={INK} strokeWidth={1.75} />
    </div>
  );
}

export default function FlyToCartDemo() {
  const [count, setCount] = useState(0);
  const [flights, setFlights] = useState([]);
  const [addedIds, setAddedIds] = useState({});
  const [bump, setBump] = useState(false);
  const cartRef = useRef(null);
  const productRefs = useRef({});

  const handleAdd = (product) => {
    const startEl = productRefs.current[product.id];
    const endEl = cartRef.current;
    if (!startEl || !endEl) return;

    const startRect = startEl.getBoundingClientRect();
    const endRect = endEl.getBoundingClientRect();
    const flightId = `${product.id}-${Date.now()}`;

    setFlights((f) => [...f, { id: flightId, startRect, endRect, Icon: product.Icon }]);
    setAddedIds((a) => ({ ...a, [product.id]: true }));
    setTimeout(() => setAddedIds((a) => ({ ...a, [product.id]: false })), 900);
  };

  const handleFlightDone = (flightId) => {
    setFlights((f) => f.filter((fl) => fl.id !== flightId));
    setCount((c) => c + 1);
    setBump(true);
    setTimeout(() => setBump(false), 320);
  };

  return (
    <div style={{ background: CANVAS, minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif" }} className="w-full">
      {flights.map((flight) => (
        <FlyingIcon key={flight.id} flight={flight} onDone={handleFlightDone} />
      ))}

      <header
        style={{ borderBottom: `1px solid ${LINE}` }}
        className="flex items-center justify-between px-6 py-4 sticky top-0 z-10"
      >
        <div className="flex items-baseline gap-2">
          <span style={{ color: INK, letterSpacing: "0.08em" }} className="font-bold text-lg uppercase">
            Field Supply Co.
          </span>
          <span style={{ color: "#8A9A82", fontFamily: "monospace" }} className="text-xs">
            No. 04
          </span>
        </div>

        <div
          ref={cartRef}
          style={{
            background: INK,
            transform: bump ? "scale(1.12)" : "scale(1)",
            transition: "transform 180ms cubic-bezier(0.34,1.56,0.64,1)",
          }}
          className="relative flex items-center gap-2 px-4 py-2 rounded-full text-white"
        >
          <ShoppingBag size={18} strokeWidth={1.75} />
          <span className="text-sm font-medium">Cart</span>
          <span
            style={{
              background: RUST,
              minWidth: 20,
              height: 20,
              transform: bump ? "scale(1.25)" : "scale(1)",
              transition: "transform 180ms cubic-bezier(0.34,1.56,0.64,1)",
            }}
            className="rounded-full text-white text-xs font-bold flex items-center justify-center px-1"
          >
            {count}
          </span>
        </div>
      </header>

      <main className="px-6 py-8">
        <div className="mb-6">
          <h1 style={{ color: INK }} className="text-2xl font-bold tracking-tight">
            Gear for the field
          </h1>
          <p style={{ color: "#6B6A5F" }} className="text-sm mt-1">
            Six essentials. Tap add, watch it land in the bag.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {PRODUCTS.map((product) => {
            const { Icon } = product;
            const justAdded = addedIds[product.id];
            return (
              <div
                key={product.id}
                style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14 }}
                className="p-4 flex flex-col"
              >
                <div className="flex items-start justify-between mb-3">
                  <span style={{ color: "#9B9A8E", fontFamily: "monospace" }} className="text-[11px]">
                    {product.sku}
                  </span>
                  <span style={{ color: MUSTARD }} className="text-[11px] font-medium">
                    In stock
                  </span>
                </div>

                <div
                  ref={(el) => (productRefs.current[product.id] = el)}
                  style={{ background: CANVAS, borderRadius: 10, aspectRatio: "1.4" }}
                  className="flex items-center justify-center mb-3"
                >
                  <Icon size={30} color={INK} strokeWidth={1.5} />
                </div>

                <div style={{ color: INK }} className="text-sm font-medium mb-0.5">
                  {product.name}
                </div>
                <div style={{ color: "#6B6A5F", fontFamily: "monospace" }} className="text-xs mb-3">
                  ${product.price.toFixed(2)}
                </div>

                <button
                  onClick={() => handleAdd(product)}
                  style={{
                    background: justAdded ? "#2F4A38" : INK,
                    color: "#fff",
                    borderRadius: 8,
                  }}
                  className="mt-auto flex items-center justify-center gap-1.5 py-2 text-xs font-semibold uppercase tracking-wide transition-colors"
                >
                  {justAdded ? <Check size={14} /> : <Plus size={14} />}
                  {justAdded ? "Added" : "Add"}
                </button>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
