import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";
import { FaEdit, FaTrash } from "react-icons/fa";

interface Blog {
  id: number;
  title: string;
  content: string;
}

const tableData: Blog[] = [
  {
    id: 1,
    title: "Blog One",
    content: "This is the first blog",
  },

  {
    id: 2,
    title: "Blog Two",
    content: "This is the second blog",
  },

  {
    id: 3,
    title: "Blog Three",
    content: "This is the third blog",
  },

  {
    id: 4,
    title: "Blog Four",
    content: "This is the forth blog",
  },

  {
    id: 5,
    title: "Blog Five",
    content: "This is the fifth blog",
  },
];
export default function BlogTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          {/* Table Header */}
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                ID
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Title
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Content
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Action
              </TableCell>
            </TableRow>
          </TableHeader>
          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {tableData.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="px-5 py-4 sm:px-6 text-start">
                  {order.id}
                </TableCell>
                <TableCell className="px-5 py-4 sm:px-6 text-start">
                  {order.title}
                </TableCell>
                <TableCell className="px-5 py-4 sm:px-6 text-start">
                  {order.content}
                </TableCell>

                <TableCell className="px-5 py-4 sm:px-6 text-start">
                  <div className="flex items-center gap-3">
                    <button
                      className="text-blue-500 hover:text-blue-700 transition"
                      title="Edit"
                    >
                      <FaEdit size={18} />
                    </button>

                    <button
                      className="text-red-500 hover:text-red-700 transition"
                      title="Delete"
                    >
                      <FaTrash size={18} />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
