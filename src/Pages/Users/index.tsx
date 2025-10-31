import type { FC } from "react";
import Table, { type Column } from "../../components/Table";
import Avatar from "../../components/Avatar";

export interface User {
  id: number;
  fullName: string;
  username: string;
  position: string;
  status: "فعال" | "غیرفعال";
  createdAt: string;
  avatarUrl: string;
}

type PropType = {
  users: User[];
};

const UsersPage: FC<PropType> = ({ users }) => {
  const columns: Column<User>[] = [
    {
      key: "id",
      header: "#",
      className: "flex w-14 border-b-0 justify-center items-center ",
      render: (user) => <Avatar src={user.avatarUrl} />,
    },
    {
      key: "fullName",
      header: "نام و نام خانوادگی",
      className:
        "flex max-w-89 grow border-b border-[#E8E8E8] pr-6 font-medium",
    },
    {
      key: "username",
      header: "نام کاربری",
      className:
        "flex max-w-38 grow text-center border-b border-[#E8E8E8] text-[#535353] ",
    },
    {
      key: "position",
      header: "سمت فرد",
      className:
        "flex max-w-45 grow text-gray-700 border-b border-[#E8E8E8] text-[#535353] ",
    },
    {
      key: "status",
      header: "وضعیت",
      className:
        "flex max-w-18 grow text-gray-700  justify-center border-b border-[#E8E8E8] ",
      render: (user) => (
        <span
          className={`flex w-17.5 h-8 rounded-full text-xs font-medium items-center justify-center border  ${
            user.status === "فعال"
              ? "bg-[#0088FF33] bg-opacity-20 border-[#0088FF] text-[#0088FF]"
              : "bg-[#FF9D0033] bg-opacity-20 border-[#FF9D00] text-[#FF9D00] "
          }`}
        >
          {user.status}
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "تاریخ ایجاد",
      className:
        "flex max-w-135 grow items-center justify-end border-b border-[#E8E8E8] text-[#535353] ",
    },
  ];

  return (
    <div className="flex flex-col max-w-full max-h-full grow">
      <div className="flex grow max-h-full w-full bg-[#F3F3F3]">
        <div className="flex grow max-h-full gap-8 flex-col max-w-full bg-white m-4 border border-[#E8E8E8] rounded-2xl ">
          <div className="flex h-7 w-27 font-medium leading-7 p-4 text-nowrap text-xl">
            <p>لیست کاربران</p>
          </div>
          <Table columns={columns} data={users} rowKey={(u) => u.id} />
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
