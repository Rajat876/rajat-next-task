"use client";
import { Fragment } from "react";
import Image from "next/image";

const icons = [
  { id: "home", label: "Home", svg: (<Image src="/dashboard-icon.svg" alt="Home" width={24} height={24} className="h-6 w-6" />) },
  { id: "search", label: "Search", svg: (<Image src="/Group 23.svg" alt="Search" width={24} height={24} className="h-6 w-6" />) },
  { id: "add", label: "Add", svg: (<Image src="/money-bag.svg" alt="Add" width={24} height={24} className="h-6 w-6" />) },
  { id: "settings", label: "Settings", svg: (<Image src="/Vector.png" alt="Settings" width={24} height={24} className="h-6 w-6" />) },
];

export default function Sidebar() {
  return (
    <aside className="w-16 bg-[#07264a] text-white min-h-screen flex flex-col items-center py-4 gap-6">
      {icons.map((it) => (
        <div key={it.id} title={it.label} className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10">
          <span className={it.id == 'search' ? 'svg-img' : ''}>{it.svg}</span>
        </div>
      ))}
    </aside>
  );
}
