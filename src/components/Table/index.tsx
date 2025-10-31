import type { ReactNode } from "react";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  className?: string;
  render?: (item: T) => ReactNode;
}

type TableProps<T> = {
  columns: Column<T>[];
  data: T[];
  rowKey: (item: T, index: number) => string | number;
};

const Table = <T,>({ columns, data, rowKey }: TableProps<T>) => {
  return (
    <div className=" w-full h-fit px-4 bg-white rounded-2xl ">
      <table className="flex flex-col w-full text-sm text-right border-collapse">
        <thead className=" flex bg-[#E4E4E7] text-[#18181B] font-semibold">
          <tr className="flex w-full px-4">
            {columns.map((col) => (
              <th
                key={col.key as string}
                className={`flex py-4 !text-black ${col.className || ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="flex w-full h-fit mt-3 flex-col">
          {data.map((item, idx) => (
            <tr
              key={rowKey(item, idx)}
              className={`flex w-full h-14 px-4  hover:bg-[#F3F3F3] `}
            >
              {columns.map((col) => (
                <td
                  key={col.key as string}
                  className={`py-3 ${col.className || ""}`}
                >
                  {col.render
                    ? col.render(item)
                    : (item[col.key as keyof T] as ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
