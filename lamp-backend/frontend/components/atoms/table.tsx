import React from "react";

interface TableProps {
  headers: { key: string; displayName: string }[];
  data: any[];
  className?: string;
  headerClassName?: string; // For header background styling
  bodyClassName?: string;
  oddRowClassName?: string; // For styling odd rows
}

const Table: React.FC<TableProps> = ({
  headers,
  data,
  className = "",
  headerClassName = "",
  oddRowClassName = "",
  bodyClassName = ""
}) => {
  return (
    <table className={`w-full table-auto ${className}`}>
      <thead className={headerClassName}>
        <tr className={headerClassName}>
          {headers.map((header, index) => (
            <th
              key={index}
              className="text-left font-normal font-noto whitespace-nowrap text-[12px] p-2 px-4"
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
              const cellValue = row[header.key] || "-";
              return (
                <td
                  key={colIndex}
                  className="font-normal font-noto text-[14px] whitespace-nowrap text-[#333333] py-4 px-4"
                >
                  {typeof cellValue === "function" ? cellValue() : cellValue}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
