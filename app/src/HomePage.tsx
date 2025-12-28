"use client";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
// import Filters from "../components/Filters";
import { useState } from "react";

export default function HomePage() {

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-6  min-h-screen">
        <div className="main-div-pro">
          <TopBar />

          {/* <section className="mt-6">
            <Filters onChange={(f) => setFilters(f)} />
          </section> */}

          {/* BondTable removed from Home — now rendered from TopBar */}
        </div>
      </main>
    </div>
  );
}

