"use client";
import { useState } from "react";
import PhoneIcon from "./icons/PhoneIcon";
import WhatsAppIcon from "./icons/WhatsAppIcon";
import BondTableSummary from "./BondTableSummary";
import BondTable from "./BondTable"; 
import BondTableCashflow from "./BondTableCashflow";

export default function TopBar() {
  const [activeTab, setActiveTab] = useState("summary");
  

  const buttonClass = (tabId: string) =>
    `tabs-class transition ${
      activeTab === tabId
        ? "active-tab"
        : "hover-tab"
    }`;

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6 main-div-topbar">
        <div className="flex items-center gap-6">
          <div>
            <h2 className="text-2xl font-semibold my-port">My Portfolio</h2>
            <nav className="mt-2 flex gap-4 text-sm text-gray-500">
              <button
                className={buttonClass("summary")}
                onClick={() => setActiveTab("summary")}
              >
                Active Portfolio Summary
              </button>
              <button
                className={buttonClass("details")}
                onClick={() => setActiveTab("details")}
              >
                Portfolio Details
              </button>
              <button
                className={buttonClass("cashflow")}
                onClick={() => setActiveTab("cashflow")}
              >
                Cashflow Timeline
              </button>
             <button className="add-button"><span className="plus">+</span> Add Bonds</button>
            </nav>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <div className="text-right">
              <div className="user-name"><span className="font-bold">YOUR RM:</span> Ramesh Kumar</div>
            </div>
            <div className="flex gap-2">
              <div className="p-1 rounded-md"><PhoneIcon className="h-4 w-4 social-icon" /></div>
              <div className="p-1 rounded-md"><WhatsAppIcon className="h-4 w-4 social-icon" /></div>
            </div>
          </div>
          <p className="title-">Matured Bonds</p>
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "summary" && <BondTable />}
        {activeTab === "details" && <BondTableSummary />}
        {activeTab === "cashflow" && <BondTableCashflow />}
      </div>
    </div>
  );
}
