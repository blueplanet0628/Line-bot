import React from "react";
import Input from "./input";
interface TableProps {
  headers: { key: string; displayName: string }[];
  data: any[];
  onChange: (updatedData: any[]) => void;
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
  oddRowClassName?: string;
}

const CheckboxTable: React.FC<TableProps> = ({
  headers,
  data,
  onChange,
  className = "",
  headerClassName = "",
  oddRowClassName = "",
  bodyClassName = ""
}) => {
  const handleCheckboxChange = (rowIndex: number, key: string) => {
    const updatedData = data.map((row, index) => {
      if (index === rowIndex) {
        return {
          ...row,
          [key]: {
            ...row[key],
            value: !row[key].value,
          },
        };
      }
      return row;
    });

    onChange(updatedData);
  };

  return (
    <table className={`w-full table-auto ${className}`}>
      <thead className={headerClassName}>
        <tr>
          {headers.map((header, index) => (
            <th
              key={index}
              className="text-left font-normal font-inter text-[#666666] whitespace-nowrap text-[12px] p-2 px-4"
            >
              {header.displayName}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex} className={`${rowIndex % 2 !== 0 ? oddRowClassName : ""} ${bodyClassName}`}>
            {headers.map((header, colIndex) => {
              const cell = row[header.key];
              return (
                <td key={colIndex} className="font-normal font-inter text-[14px] whitespace-nowrap text-[#333333] py-4 px-4">
                  <div className="flex items-center">
                    <Input
                      className="w-[18px] h-[18px]"
                      name=''
                      type="checkbox"
                      value={cell.value}
                      tickWidth={10}
                      setValue={() => handleCheckboxChange(rowIndex, header.key)}
                    />
                    <label className="ml-2">{cell.label}</label>
                  </div>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CheckboxTable;