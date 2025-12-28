"use client";
import { useState } from "react";

type FiltersProps = {
  onChange?: (filters: Record<string, string>) => void;
};

export default function Filters({ onChange }: FiltersProps) {
  const [state, setState] = useState({
    type: "All",
    rating: "All",
    coupon: "All",
    frequency: "All",
  });

  function update(k: string, v: string) {
    const next = { ...state, [k]: v };
    setState(next);
    onChange?.(next);
  }

  const selectClass = "w-full button-css";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
      <select className={selectClass} value={state.type} onChange={(e) => update("type", e.target.value)}>
        <option>All Bond Types</option>
        <option>Corporate</option>
        <option>PSU</option>
        <option>Government</option>
        <option>Municipal</option>
      </select>

      <select className={selectClass} value={state.rating} onChange={(e) => update("rating", e.target.value)}>
        <option>All Bond Ratings</option>
        <option>AAA</option>
        <option>AA</option>
        <option>A</option>
      </select>

      <select className={selectClass} value={state.coupon} onChange={(e) => update("coupon", e.target.value)}>
        <option>All Coupons</option>
        <option>0-3%</option>
        <option>3-6%</option>
        <option>6%+</option>
      </select>

      <select className={selectClass} value={state.frequency} onChange={(e) => update("frequency", e.target.value)}>
        <option>All Payment Frequencies</option>
        <option>Quarterly</option>
        <option>Semi-Annual</option>
        <option>Annually</option>
      </select>
    </div>
  );
}
