"use client";
import React, { useState } from "react";
import type { Bond } from "../types";
import Badge from "./Badge";
import Filters from "./Filters";

function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

type Row = {
  id: number;
  name: string;
  title?: string;
  isinNo?: string;
  type?: string;
  quantity?: number;
  price?: string;
  value?: string;
  yield?: string;
};


export default function BondTable({ rows }: { rows?: Row[] }) {
  const data: Row[] = Array.isArray(rows)
    ? rows
    : [
      { id: 1, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 2, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN987654321", type: "PSU", quantity: 50, price: "₹1,020", value: "₹51,000", yield: "6.2%" },
      { id: 3, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 4, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 5, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 6, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 7, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 8, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 9, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 10, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 11, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 12, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },
      { id: 13, name: "0% MUTHOOT FINANCE LIMITED 23/Dec/2025", title:'Motilal Oswal Financial Services Limited', isinNo: "IN123456789", type: "Corporate", quantity: 100, price: "₹1,050", value: "₹1,05,000", yield: "6.5%" },

    ];
  const [filters, setFilters] = useState({});


  return (
    <>
      <section className="mt-6 mb-6">
        <Filters onChange={(f) => setFilters(f)} />
      </section>
      <div className="overflow-x-auto bg-white">
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs text-black uppercase table-head">
            <tr>
              <th className="px-4 py-3">Security Name</th>
              <th className="px-4 py-3">ISIN</th>
              <th className="px-4 py-3">Bond Type</th>
              <th className="px-4 py-3">Coupon</th>
              <th className="px-4 py-3">Investment Amount</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Interest Frequency</th>
              <th className="px-4 py-3">Maturity Date</th>
              <th className="px-4 py-3">Add Outside Entries</th>
              <th className="px-4 py-3">Bond Request</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {data.map((b) => (
              <tr key={b.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 align-top">
                  <div className="font-semibold">{b.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{b.title}</div>
                </td>
                <td className="px-4 py-4 align-top text-gray-700">{b.isinNo}</td>
                <td className="px-4 py-4 align-top button-type">
                  {/* <Badge label={b.type} variant={b.type === "Corporate" ? "purple" : b.type === "PSU" ? "red" : "gray"} /> */}
                  <span className={b.type === "Corporate" ? "purple" : b.type === "PSU" ? "red" : "gray"}>{b.type}</span>
                </td>
                <td className="px-4 py-4 align-top">{b.yield}</td>
                <td className="px-4 py-4 align-top">{formatINR(b.quantity ?? 0)}</td>
                <td className="px-4 py-4 align-top">{b.quantity}</td>
                <td className="px-4 py-4 align-top">{b.price}</td>
                <td className="px-4 py-4 align-top">{b.value}</td>
                <td className="px-4 py-4 align-top">
                  <div className="flex gap-2">
                    <button className="buy-btn">Buy</button>
                    <button className="buy-btn sell-btn">Sell</button>
                  </div>
                </td>
                <td className="px-4 py-4 align-top">
                  <div className="flex gap-2">
                    <button className="buy-btn">Buy</button>
                    <button className="buy-btn sell-btn">Sell</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
