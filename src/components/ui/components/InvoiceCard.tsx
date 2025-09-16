type StatusType =
  | "Unpaid"
  | "Paid"
  | "Disputed"
  | "Partially Paid"
  | "Overdue"
  | "Awaited"
  | "Draft";
const statusStyles: Record<StatusType, string> = {
  Unpaid: "bg-gray-100 text-gray-500",
  Paid: "bg-green-100 text-green-500",
  Disputed: "bg-red-100 text-red-500",
  "Partially Paid": "bg-orange-100 text-orange-600",
  Overdue: "bg-red-200 text-red-800",
  Awaited: "bg-orange-100 text-orange-600",
  Draft: "bg-gray-200 text-gray-700",
};
interface InvoiceCardProps {
  title: string;
  amount: string;
  dueDate: string;
  status: StatusType | string;
}
const InvoiceCard = ({ title, amount, dueDate, status }: InvoiceCardProps) => {
  return (
    <div className="p-4  mb-4 border rounded-2xl flex justify-between items-center bg-white  shadow-sm">
      <div className="flex flex-col">
        <h3 className="font-medium"> {title}</h3>
        <p className="text-sm text-gray-500">
          {amount}, Due: {dueDate}
        </p>
      </div>
      <div
        className={`px-3 py-1 rounded-full text-center text-xs font-medium ${
          statusStyles[status as StatusType]
        }`}
      >
        {status}
      </div>
    </div>
  );
};
export default InvoiceCard;
