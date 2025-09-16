import Header from "../components/ui/components/Header";
import CreateInvoice from "../components/ui/components/CreateInvoice";
import InvoiceReminder from "../components/ui/components/InvoiceReminder";
import TimePeriodFilter from "@/components/ui/components/TimePeriodFilter";
import IncomeTrends from "@/components/ui/components/IncomeTrends";
import InvoiceList from "@/components/ui/components/InvoiceList";
import Footer from "@/components/ui/components/Footer";
import StatCard from "@/components/ui/components/StatCard";
import MenuBar from "@/components/ui/components/Menubar";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <MenuBar />
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <CreateInvoice />
          <InvoiceReminder />
        </div>

        <TimePeriodFilter />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          <StatCard title="Total Earnings" amount="₹1,25,000" />
          <div className="flex gap-2">
            <StatCard title="Payment Awaited" amount="₹25,000" />
            <StatCard title="Payment Overdue" amount="₹25,000" />
          </div>
        </div>

        <IncomeTrends />
        <InvoiceList />
      </main>

      <Footer />
    </div>
  );
}
