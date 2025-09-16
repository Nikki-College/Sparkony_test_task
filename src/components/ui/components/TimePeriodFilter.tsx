"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays } from "lucide-react";

const ranges = ["1 month", "3 months", "1 year"];

const TimePeriodFilter = ({
  onChange,
}: {
  onChange?: (range: string) => void;
}) => {
  const [selected, setSelected] = useState<string>("1 month");

  const handleSelect = (range: string) => {
    setSelected(range);
    onChange?.(range);
  };

  return (
    <Card className="m-4 p-4 text-gray-700">
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="text-base font-semibold">Time Period</CardTitle>
        <span className="text-sm text-gray-500">dd:mm:yyyy – dd:mm:yyyy</span>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3 flex-wrap">
          {ranges.map((range) => (
            <button
              key={range}
              onClick={() => handleSelect(range)}
              className={`rounded-2xl border px-4 py-2 text-sm transition ${
                selected === range
                  ? "bg-purple-600 text-white border-purple-600"
                  : "hover:bg-gray-100"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
        <button
          onClick={() => handleSelect("custom")}
          className={`flex items-center gap-2 mt-3 rounded-2xl border px-4 py-2 text-sm transition ${
            selected === "custom"
              ? "bg-purple-600 text-white border-purple-600"
              : "hover:bg-gray-100"
          }`}
        >
          <CalendarDays className="w-4 h-4" />
          <span>Custom</span>
        </button>
      </CardContent>
    </Card>
  );
};

export default TimePeriodFilter;
