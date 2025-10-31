import type { FC } from "react";
import Table, { Column } from "./Table";
import Avatar from "./Avatar";

interface User {
  id: number;
  fullName: string;
  username: string;
  position: string;
  status: "فعال" | "غیرفعال";
  createdAt: string;
  avatarUrl?: string;
}

type PropType = {
  users: User[];
};

const UserTable: FC<PropType> = ({ users }) => {
  // تعریف ستون‌ها
  const columns: Column<User>[] = [
    {
      key: "id",
      header: "#",
      className: "w-10 text-center text-gray-500",
    },
    {
      key: "fullName",
      header: "نام و نام خانوادگی",
      render: (user) => <Avatar src={user.avatarUrl} />,
    },
    {
      key: "username",
      header: "نام کاربری",
      className: "text-gray-700",
    },
    {
      key: "position",
      header: "سمت فرد",
      className: "text-gray-700",
    },
    {
      key: "status",
      header: "وضعیت",
      render: (user) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            user.status === "فعال"
              ? "bg-blue-100 text-blue-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {user.status}
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "تاریخ ایجاد",
      className: "text-gray-600",
    },
  ];

  // رندر جدول
  return <Table columns={columns} data={users} rowKey={(u) => u.id} />;
};

export default UserTable;
