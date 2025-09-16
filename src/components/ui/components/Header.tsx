import Image from "next/image";
import { IoChevronBackOutline } from "react-icons/io5";
const Header = () => {
  return (
    <div className="flex p-4 w-full justify-between ">
      <div className="flex items-center gap-2">
        <IoChevronBackOutline className="w-5 h-5" />
        <button className="text-base">Back</button>
      </div>
      <div className="text-lg font-medium">Dashboard</div>
      <div>
        <Image
          src="/Shape.png"
          alt="avatar"
          width={40}
          height={40}
          className="rounded-full"
        />
      </div>
    </div>
  );
};
export default Header;
