"use client";
import { FaBatteryFull } from "react-icons/fa6";

import { IoIosWifi } from "react-icons/io";
import { GiNetworkBars } from "react-icons/gi";
import { useState, useEffect } from "react";
const MenuBar = () => {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 m-4 rounded-2xl border flex justify-between">
      <div>{time}</div>
      <div className="flex gap-2 text-xl">
        <GiNetworkBars />
        <IoIosWifi />
        <FaBatteryFull />
      </div>
    </div>
  );
};
export default MenuBar;
