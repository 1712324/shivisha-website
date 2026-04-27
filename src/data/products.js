export const products = [
  {
    id: "pos",
    name: "POS / Kirana Management System",
    shortName: "POS / Kirana",
    slug: "pos-kirana",
    eyebrow: "Retail operations",
    tagline: "Fast billing, reliable stock control, and smoother customer credit tracking.",
    short:
      "A complete retail management system for kirana stores, supermarkets, and local shops.",
    description:
      "Manage billing, stock, UPI payments, thermal printing, and Udhaar records from one practical SaaS workspace built for everyday retail teams.",
    features: [
      "Billing system",
      "Inventory tracking",
      "UPI payment integration",
      "Thermal printing",
      "Customer & Udhaar management"
    ],
    highlights: ["Quick checkout", "Live stock sync", "Customer credit ledger"],
    metrics: [
      ["Today sales", "INR 48,320"],
      ["Bills", "186"],
      ["Low stock", "12"]
    ],
    rows: ["Rice 25kg", "Cooking Oil", "Daily Milk", "UPI settled"],
    chart: [42, 68, 54, 84, 76, 92],
    pricing: [
      {
        plan: "Basic",
        price: "INR 999/mo",
        note: "For small shops starting digital billing.",
        features: ["Billing system", "Basic inventory", "Customer records"]
      },
      {
        plan: "Standard",
        price: "INR 1,999/mo",
        note: "For growing stores with payments and reports.",
        popular: true,
        features: ["UPI integration", "Thermal printing", "Udhaar management"]
      },
      {
        plan: "Premium",
        price: "INR 3,499/mo",
        note: "For multi-counter or multi-branch retail.",
        features: ["Advanced reports", "Role access", "Priority support"]
      }
    ]
  },
  {
    id: "school",
    name: "School Management System",
    shortName: "School",
    slug: "school-management",
    eyebrow: "Education management",
    tagline: "Organize students, attendance, fees, and results in one school workspace.",
    short:
      "A cloud-ready school management platform for administrators, teachers, and office teams.",
    description:
      "Centralize student data, attendance, fee collection, academic results, and daily administration so schools can reduce paperwork and improve visibility.",
    features: [
      "Student management",
      "Attendance tracking",
      "Fee management",
      "Result system"
    ],
    highlights: ["Student profiles", "Fee reminders", "Academic reports"],
    metrics: [
      ["Students", "1,248"],
      ["Attendance", "94%"],
      ["Fees due", "INR 2.6L"]
    ],
    rows: ["Class 8 attendance", "Term result draft", "Fee receipt", "New admission"],
    chart: [56, 64, 72, 58, 86, 78],
    pricing: [
      {
        plan: "Basic",
        price: "INR 1,499/mo",
        note: "For small schools moving records online.",
        features: ["Student management", "Attendance tracking", "Basic reports"]
      },
      {
        plan: "Standard",
        price: "INR 2,999/mo",
        note: "For schools managing academics and fees together.",
        popular: true,
        features: ["Fee management", "Result system", "Parent-ready reports"]
      },
      {
        plan: "Premium",
        price: "INR 5,499/mo",
        note: "For larger institutions with custom workflows.",
        features: ["Multi-branch access", "Custom reports", "Priority support"]
      }
    ]
  },
  {
    id: "hospital",
    name: "Hospital Management System",
    shortName: "Hospital",
    slug: "hospital-management",
    eyebrow: "Healthcare operations",
    tagline: "Simplify patient records, appointments, billing, and doctor coordination.",
    short:
      "A hospital management system for clinics, nursing homes, and healthcare teams.",
    description:
      "Bring patient records, appointment scheduling, billing, reports, and doctor management into a secure, organized system for faster front-desk and clinical workflows.",
    features: [
      "Patient records",
      "Appointment scheduling",
      "Billing & reports",
      "Doctor management"
    ],
    highlights: ["Patient timeline", "Appointment queue", "Doctor roster"],
    metrics: [
      ["Patients today", "86"],
      ["Appointments", "42"],
      ["Reports", "128"]
    ],
    rows: ["OPD queue", "Dr. Sharma roster", "Invoice ready", "Patient follow-up"],
    chart: [60, 42, 78, 56, 88, 70],
    pricing: [
      {
        plan: "Basic",
        price: "INR 1,999/mo",
        note: "For clinics managing patient flow digitally.",
        features: ["Patient records", "Appointments", "Basic billing"]
      },
      {
        plan: "Standard",
        price: "INR 3,999/mo",
        note: "For hospitals that need reporting and doctor workflows.",
        popular: true,
        features: ["Billing & reports", "Doctor management", "Role access"]
      },
      {
        plan: "Premium",
        price: "INR 7,499/mo",
        note: "For multi-department healthcare operations.",
        features: ["Department reports", "Custom modules", "Priority support"]
      }
    ]
  },
  {
    id: "inventory",
    name: "Inventory Management System",
    shortName: "Inventory",
    slug: "inventory-management",
    eyebrow: "Stock control",
    tagline: "Track stock, avoid shortages, and understand inventory movement faster.",
    short:
      "A focused inventory platform for businesses that need accurate stock visibility.",
    description:
      "Monitor stock levels, receive low-stock alerts, and use reports and analytics to control purchasing, warehouse movement, and business planning.",
    features: [
      "Stock tracking",
      "Alerts for low stock",
      "Reports & analytics"
    ],
    highlights: ["Stock ledger", "Low-stock alerts", "Analytics dashboard"],
    metrics: [
      ["Stock value", "INR 18.7L"],
      ["Items", "3,420"],
      ["Alerts", "29"]
    ],
    rows: ["Warehouse sync", "Low-stock batch", "Purchase order", "Monthly report"],
    chart: [46, 72, 66, 84, 62, 90],
    pricing: [
      {
        plan: "Basic",
        price: "INR 999/mo",
        note: "For simple stock tracking and item control.",
        features: ["Stock tracking", "Item categories", "Basic reports"]
      },
      {
        plan: "Standard",
        price: "INR 1,999/mo",
        note: "For teams that need alerts and analytics.",
        popular: true,
        features: ["Low-stock alerts", "Reports & analytics", "User roles"]
      },
      {
        plan: "Premium",
        price: "INR 3,999/mo",
        note: "For warehouses and high-volume stock teams.",
        features: ["Multi-location stock", "Advanced analytics", "Priority support"]
      }
    ]
  }
];

export const testimonials = [
  {
    quote:
      "The billing and stock workflow feels simple for our staff, and the reports help us understand daily sales without extra effort.",
    name: "Retail Owner",
    role: "Kirana Store"
  },
  {
    quote:
      "Student records, attendance, and fees are easier to manage now. The system gives our office team a cleaner daily process.",
    name: "Administrator",
    role: "Private School"
  },
  {
    quote:
      "The appointment and billing flow makes front-desk work faster, especially during busy OPD hours.",
    name: "Clinic Manager",
    role: "Healthcare"
  }
];

export const featureCopy = {
  "Billing system": "Create quick invoices, manage discounts, and keep billing records organized.",
  "Inventory tracking": "Monitor stock movement and keep item availability visible across daily sales.",
  "UPI payment integration": "Accept digital payments and keep settlement details connected to each bill.",
  "Thermal printing": "Print compact receipts for fast retail counters and customer handover.",
  "Customer & Udhaar management": "Track customer balances, payments, and credit history in one place.",
  "Student management": "Maintain student profiles, classes, sections, and administrative records.",
  "Attendance tracking": "Record attendance and review trends by class, section, or date.",
  "Fee management": "Manage collections, receipts, dues, and payment follow-ups.",
  "Result system": "Prepare marks, grades, and academic summaries with cleaner records.",
  "Patient records": "Keep patient details, visit history, and treatment notes accessible.",
  "Appointment scheduling": "Organize bookings, queues, and follow-ups for smoother visits.",
  "Billing & reports": "Create bills and review operational reports for better decisions.",
  "Doctor management": "Manage doctor schedules, departments, and availability.",
  "Stock tracking": "Track item quantities, movement, and availability across your stock cycle.",
  "Alerts for low stock": "Receive timely prompts when important items need replenishment.",
  "Reports & analytics": "Understand stock value, movement, and performance through clear reports."
};
