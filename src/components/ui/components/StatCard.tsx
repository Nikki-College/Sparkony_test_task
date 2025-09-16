interface StatCardProps {
  title: string;
  amount: string;
}
const StatCard = ({ title, amount }: StatCardProps) => {
  return (
    <div className="p-4  flex justify-between items-center bg-white shadow  rounded-2xl">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="font-semibold text-lg text-gray-800">{amount}</p>
    </div>
  );
};
export default StatCard;
