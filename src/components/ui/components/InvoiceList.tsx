import InvoiceCard from "./InvoiceCard";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Icon } from "lucide-react";
const invoices = [
  {
    title: "client Name",
    amount: "₹1,25,000",
    dueDate: "2024-06-15",
    status: "Unpaid",
  },
  {
    title: "Income Trend",
    amount: "₹1,25,000",
    dueDate: "2024-06-15",
    status: "Disputed",
  },
  {
    title: "Income Trend",
    amount: "₹1,25,000",
    dueDate: "2024-06-15",
    status: "Paid",
  },
  {
    title: "Income Trend",
    amount: "₹1,25,000",
    dueDate: "2024-06-15",
    status: "Partially Paid",
  },
  {
    title: "Income Trend",
    amount: "₹1,25,000",
    dueDate: "2024-06-15",
    status: "Overdue",
  },
  {
    title: "Income Trend",
    amount: "₹1,25,000",
    dueDate: "2024-06-15",
    status: "Awaited",
  },
  {
    title: "Income Trend",
    amount: "₹1,25,000",
    dueDate: "2024-06-15",
    status: "Draft",
  },
];
const InvoiceList = () => {
  return (
    <div className="m-4 bg-white shadow rounded-2xl">
      <Accordion type="single" collapsible>
        <AccordionItem value="invoices">
          <AccordionTrigger className="px-4 py-3 font-semi-bold text-gray-700">
            <h2 className="w-full text-left font-bold text-gray-500 p-4">
              Your Invoices
            </h2>
          </AccordionTrigger>
          <AccordionContent>
            <div className="divide-y">
              {invoices.map((invoice) => (
                <InvoiceCard {...invoice} />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
export default InvoiceList;
