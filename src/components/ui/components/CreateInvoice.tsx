import Image from "next/image";
const CreateInvoice = () => {
  return (
    <div className="flex  flex-col items-center text-center bg-gray-200 rounded-3xl  p-4 shadow-md  ">
      {" "}
      <Image
        src="/Frame.png"
        alt="photo"
        width={64}
        height={64}
        className="mb-4"
      />
      <p className="text-lg font-semibold text-purple-600 mb-1">
        {" "}
        Create New Invoice
      </p>
      <p className="text-sm text-gray-500">
        Start by creating and sending new Invoice
      </p>
    </div>
  );
};
export default CreateInvoice;
