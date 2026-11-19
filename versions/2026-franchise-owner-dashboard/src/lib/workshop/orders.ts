export type OrderStatus = "Order Received" | "PICK UP" | "UNDER REPAIR" | "OUT FOR DELIVERY" | "DELIVERED" | "ORDER CANCELLED";
export const ORDER_STATUSES: OrderStatus[] = ["Order Received", "PICK UP", "UNDER REPAIR", "OUT FOR DELIVERY", "DELIVERED", "ORDER CANCELLED"];
export type RepairOrder = {
  id: string; name: string; email: string; store: string; address: string; pickup: string;
  payment: "Cash" | "Card" | "UPI"; date: string; delivery: string; status: OrderStatus;
  items: { device: string; service: string; cost: number }[];
  inventoryCost: number | null; inventoryLocked: boolean; viaWeb: boolean;
};

export const INITIAL_REPAIR_ORDERS: RepairOrder[] = [
  {
    id: "731012658", name: "KANGHUJAM", email: "cx@gmail.com", store: "ASR FIXIT IMPHAL 23",
    address: "IMPHAL, Zip: 795002 · Contact no: 8472922196", pickup: "Store Visit on 24 Jul 2026",
    payment: "Cash", date: "July 24, 2026 at 11:51 AM", delivery: "Not Delivered", status: "Order Received",
    items: [{ device: "Others Other Phones", service: "Phone Diagnosis", cost: 149 }],
    inventoryCost: null, inventoryLocked: false, viaWeb: true,
  },
  {
    id: "731012657", name: "Nilesh Barai", email: "yoyonileshbarai@gmail.com", store: "NEAR INDIAN OIL PETROL PUMP DAMANJODI",
    address: "Damanjodi main road, near Indian oil petrol pump, Zip: 763008 · Contact no: 6371523699", pickup: "Store Visit on 23 Jul 2026",
    payment: "Cash", date: "July 23, 2026 at 1:35 PM", delivery: "Not Delivered", status: "Order Received",
    items: [{ device: "OnePlus Others", service: "Dead Phone Diagnosis", cost: 100 }, { device: "OnePlus Others", service: "Phone Diagnosis", cost: 100 }],
    inventoryCost: 300, inventoryLocked: true, viaWeb: false,
  },
];