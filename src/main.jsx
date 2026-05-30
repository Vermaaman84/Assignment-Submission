import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  CircleUserRound,
  Menu,
  Search,
  ShieldCheck,
  Tag,
  WalletCards,
} from "lucide-react";
import "./styles.css";

const defaultFields = [
  {
    label: "Company Name",
    value: "abhigyan",
    placeholder: "Enter company name",
  },
  {
    label: "Email",
    value: "abhigyan.pandey@getreelax.com",
    placeholder: "Enter your email",
    type: "email",
  },
  {
    label: "GST Number (Optional)",
    value: "",
    placeholder: "GST Number",
    optional: true,
  },
  {
    label: "PAN Number (Optional)",
    value: "",
    placeholder: "PAN Number",
    optional: true,
  },
  {
    label: "Premise/House no.",
    value: "",
    placeholder: "Premise/House no.",
  },
  {
    label: "Street",
    value: "",
    placeholder: "Street",
  },
  {
    label: "State",
    value: "",
    placeholder: "Select state",
    select: true,
    options: ["Maharashtra", "Karnataka", "Delhi", "Tamil Nadu"],
  },
  {
    label: "City",
    value: "",
    placeholder: "Select city",
    select: true,
    options: ["Mumbai", "Bengaluru", "New Delhi", "Chennai"],
  },
  {
    label: "Country",
    value: "India",
    placeholder: "Country",
  },
  {
    label: "Pin Code",
    value: "",
    placeholder: "Pincode",
  },
];

function Header({ onUpgrade, onCreateCampaign, onProfile }) {
  return (
    <header className="topbar">
      <div className="searchBox">
        <span>Find influencers to collaborate with</span>
        <Search size={18} strokeWidth={2.4} />
      </div>
      <div className="navActions">
        <button className="upgradeBtn" type="button" onClick={onUpgrade}>
          <ShieldCheck size={13} />
          Upgrade
        </button>
        <button className="campaignBtn" type="button" onClick={onCreateCampaign}>
          + Create Campaign
        </button>
        <button className="profilePill" type="button" onClick={onProfile}>
          <CircleUserRound size={24} fill="#4f7eea" stroke="#4f7eea" />
          <Menu size={23} strokeWidth={2.4} />
        </button>
      </div>
    </header>
  );
}

function Field({ label, value, placeholder, select, options, type, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className={`input ${select ? "selectInput" : ""}`}>
        {select ? (
          <select value={value} onChange={(event) => onChange(event.target.value)}>
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            value={value}
            placeholder={placeholder}
            type={type || "text"}
            onChange={(event) => onChange(event.target.value)}
          />
        )}
        {select && <ChevronDown size={17} strokeWidth={2.7} />}
      </div>
    </label>
  );
}

function DetailsForm() {
  const initialForm = useMemo(
    () => defaultFields.reduce((acc, field) => ({
      ...acc,
      [field.label]: field.value,
    }), {}),
    []
  );

  const [formValues, setFormValues] = useState(initialForm);
  const [status, setStatus] = useState("");

  const handleFieldChange = (label, newValue) => {
    setFormValues((current) => ({ ...current, [label]: newValue }));
  };

  const handleCancel = () => {
    setFormValues(initialForm);
    setStatus("Form reset to default values.");
  };

  const handleSave = () => {
    setStatus("Details saved successfully.");
    alert("Details saved successfully.");
  };

  return (
    <section className="detailsPanel">
      <h1>Review your details</h1>
      <h2>Billing Information</h2>
      <div className="fieldGrid">
        {defaultFields.map((field) => (
          <Field
            key={field.label}
            {...field}
            value={formValues[field.label]}
            onChange={(value) => handleFieldChange(field.label, value)}
          />
        ))}
      </div>
      {status && <div className="formStatus">{status}</div>}
      <div className="divider" />
      <div className="formActions">
        <button className="cancelBtn" type="button" onClick={handleCancel}>
          Cancel
        </button>
        <button className="saveBtn" type="button" onClick={handleSave}>
          Save Details
        </button>
      </div>
    </section>
  );
}

function CouponRow({ code, note, active, onSelect }) {
  return (
    <div className={`couponRow ${active ? "active" : ""}`} onClick={() => onSelect(code)}>
      <div>
        <strong>{code}</strong>
        <span>{note}</span>
      </div>
      <span className={`radio ${active ? "checked" : ""}`} />
    </div>
  );
}

function OrderSummary() {
  const [couponCode, setCouponCode] = useState("");
  const [activeCoupon, setActiveCoupon] = useState("WELCOME20");
  const [walletApplied, setWalletApplied] = useState(false);

  const couponList = [
    { code: "WELCOME20", note: "20% off on your first month" },
    { code: "ANNUAL50", note: "50% off on annual plans" },
  ];

  const handleWalletApply = () => {
    setWalletApplied(true);
    alert("Wallet balance applied successfully.");
  };

  const handleCouponApply = () => {
    if (!couponCode.trim()) {
      alert("Enter a coupon code to apply.");
      return;
    }
    setActiveCoupon(couponCode.trim());
    alert(`Coupon applied: ${couponCode.trim()}`);
    setCouponCode("");
  };

  const handleSelectCoupon = (code) => {
    setActiveCoupon(code);
    alert(`Selected coupon: ${code}`);
  };

  const handleProceed = () => {
    alert("Proceeding to payment.");
  };

  const handleGrowthUpgrade = () => {
    alert("Upgrade to Growth Plan clicked.");
  };

  return (
    <aside className="summaryColumn">
      <section className="summaryCard planCard">
        <h2>Order Summary</h2>
        <div className="selectedPlan">
          <div>
            <strong>&#8377;4,999</strong>
            <span>/month</span>
            <p>Includes 5,000 credits/mo.</p>
          </div>
          <div className="planBadge">
            <span>SELECTED PLAN</span>
            Startup
          </div>
        </div>
        <button className="growthBtn" type="button" onClick={handleGrowthUpgrade}>
          <span className="dotIcon" />
          Upgrade to Growth Plan
        </button>
      </section>

      <section className="summaryCard couponCard">
        <div className="walletRow">
          <div className="walletCopy">
            <WalletCards size={19} />
            <div>
              <strong>Wallet Balance</strong>
              <span>&#8377;500.00 available</span>
            </div>
          </div>
          <button type="button" onClick={handleWalletApply}>
            {walletApplied ? "Applied" : "Apply"}
          </button>
        </div>

        <div className="couponBox">
          <div className="couponHead">
            <div>
              <Tag size={19} />
              <strong>Apply Coupon</strong>
            </div>
            <ChevronUp size={16} />
          </div>
          <div className="couponEntry">
            <input
              value={couponCode}
              placeholder="Enter coupon code"
              onChange={(event) => setCouponCode(event.target.value)}
            />
            <button type="button" onClick={handleCouponApply}>
              Apply
            </button>
          </div>
          {couponList.map((coupon) => (
            <CouponRow
              key={coupon.code}
              code={coupon.code}
              note={coupon.note}
              active={activeCoupon === coupon.code}
              onSelect={handleSelectCoupon}
            />
          ))}
        </div>

        <div className="totals">
          <div>
            <span>Subtotal</span>
            <strong>&#8377;14,999.00</strong>
          </div>
          <div>
            <span>Tax (18% GST)</span>
            <strong>&#8377;1,079.64</strong>
          </div>
        </div>
        <div className="dueToday">
          <span>Total due today</span>
          <strong>16,078.64</strong>
        </div>
        <button className="payBtn" type="button" onClick={handleProceed}>
          Proceed to Payment
        </button>
      </section>
    </aside>
  );
}

function App() {
  const handleUpgrade = () => alert("Upgrade clicked.");
  const handleCreateCampaign = () => alert("Create Campaign clicked.");
  const handleProfile = () => alert("Profile menu clicked.");
  const handleBack = (event) => {
    event.preventDefault();
    alert("Back to plans clicked.");
  };

  return (
    <>
      <Header
        onUpgrade={handleUpgrade}
        onCreateCampaign={handleCreateCampaign}
        onProfile={handleProfile}
      />
      <main className="pageShell">
        <a className="backLink" href="#" onClick={handleBack}>
          <ChevronLeft size={16} strokeWidth={3} />
          Back to plans
        </a>
        <div className="checkoutGrid">
          <DetailsForm />
          <OrderSummary />
        </div>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
