import Image from "next/image";

const Footer = () => {
  return (
    <div className="px-6 py-8 flex flex-col items-center gap-3 bg-white border-t">
      <Image src="/logo.png" alt="logo image" width={90} height={18} />
      <p className="text-gray-500 font-normal text-sm-">
        sparking the creater economy
      </p>
    </div>
  );
};
export default Footer;
