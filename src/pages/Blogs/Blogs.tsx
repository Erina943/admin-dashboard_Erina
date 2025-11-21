import { useState, useEffect } from "react";

// UI
import { useModal } from "../../hooks/useModal";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import DataTable from "../../components/tables/DataTable";
import { Modal } from "../../components/ui/modal";
import Label from "../../components/form/Label";
import Input from "../../components/form/input/InputField";
import Button from "../../components/ui/button/Button";
import { PlusIcon, PencilIcon, TrashBinIcon } from "../../icons";

interface Blog {
  id: number;
  title: string;
  content: string;
}

type Column<T> = {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
};

interface queryParamType {
  [key: string]: any;
}

const sortCols = ["title", "content"];

//  SAMPLE DATA

const sampleData = [
  {
    id: 1,
    title: "Understanding the Administrator Role in School Management",
    content:
      "The Administrator has full access within the school management system. They manage users, courses, permissions, and system settings, ensuring smooth and secure operation across the entire platform.",
  },
  {
    id: 2,
    title: "What Does a Principal Do in a School System?",
    content:
      "The Principal oversees academic and administrative operations. Their role includes supervising teachers, reviewing school performance, and ensuring all departments align with academic standards.",
  },
  {
    id: 3,
    title: "Responsibilities of a Teacher in Modern Education",
    content:
      "Teachers manage class schedules, assignments, student grades, and attendance. They directly influence student learning and academic progress.",
  },
  {
    id: 4,
    title: "Student Role in a Digital School Management System",
    content:
      "Students can view their courses, grades, and attendance records. They focus on learning materials, progress tracking, and classroom engagement.",
  },
  {
    id: 5,
    title: "How Parents Stay Connected Using School Systems",
    content:
      "Parents can monitor their child's academic progress and attendance. This strengthens communication between families and the school.",
  },
  {
    id: 6,
    title: "Why Librarians Are Essential in School Operations",
    content:
      "The Librarian manages book inventories, borrowing and returning activities, and ensures that learning materials are available for students and faculty.",
  },
  {
    id: 7,
    title: "The Role of the Accountant in School Finance Management",
    content:
      "Accountants handle student fees, payments, and financial reports. They ensure accurate financial records and transparent accounting.",
  },
  {
    id: 8,
    title: "Receptionist: The First Point of Contact in Schools",
    content:
      "Receptionists manage student registration, inquiries, and front desk operations. Their role helps maintain smooth communication within the school environment.",
  },
  {
    id: 9,
    title: "IT Support: Keeping School Systems Running Smoothly",
    content:
      "IT Support staff handle system maintenance, technical issues, and user support to ensure digital tools run effectively for all users.",
  },
  {
    id: 10,
    title: "Exam Coordinator Responsibilities Explained",
    content:
      "The Exam Coordinator organizes exam schedules, manages exam materials, and oversees result publication to maintain exam integrity.",
  },
  {
    id: 11,
    title: "Assistant Exam Coordinator: Supporting Exam Operations",
    content:
      "This role supports the main exam coordinator in managing schedules, organizing materials, and ensuring examination processes run efficiently.",
  },
  {
    id: 12,
    title: "Extended IT Support Role in School Digital Infrastructure",
    content:
      "An additional IT Support role may handle specialized tasks such as hardware maintenance or network troubleshooting, supporting the main IT department.",
  },
];

export default function Blog() {
  const createModal = useModal();
  const editModal = useModal();
  const deleteModal = useModal();

  const [data, setData] = useState<Blog[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const [queryParams, setQueryParams] = useState<queryParamType>({
    page: 1,
    per_page: 10,
    sort_by: "id",
    sort_order: "asc",
  });

  useEffect(() => {
    setData(sampleData); // load sample data
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // CREATE BLOG

  const saveData = () => {
    const newBlog: Blog = {
      id: data.length + 1,
      title: formData.title,
      content: formData.content,
    };

    setData((prev) => [...prev, newBlog]);
    createModal.closeModal();
    setFormData({ title: "", content: "" });
  };

  // EDIT BLOG

  const handleEdit = (id: number) => {
    const target = data.find((b) => b.id === id);
    if (!target) return;

    setSelectedBlog(target);
    setFormData({ title: target.title, content: target.content });
    editModal.openModal();
  };

  const updateBlog = () => {
    if (!selectedBlog) return;

    setData((prev) =>
      prev.map((item) =>
        item.id === selectedBlog.id
          ? { ...item, title: formData.title, content: formData.content }
          : item
      )
    );

    editModal.closeModal();
  };

  // DELETE BLOG

  const handleDelete = (id: number) => {
    const target = data.find((b) => b.id === id);
    if (!target) return;

    setSelectedBlog(target);
    deleteModal.openModal();
  };

  const deleteBlog = () => {
    if (!selectedBlog) return;

    setData((prev) => prev.filter((item) => item.id !== selectedBlog.id));

    deleteModal.closeModal();
  };

  // TABLE COLUMNS

  const columns: Column<Blog>[] = [
    { key: "id", header: "ID", render: (b: Blog) => b.id },
    { key: "title", header: "Title", render: (b: Blog) => b.title },
    { key: "content", header: "Content", render: (b: Blog) => b.content },
    {
      key: "action",
      header: "Action",
      render: (b: Blog) => (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => handleEdit(b.id)}>
            <PencilIcon className="size-5" />
          </button>
          <button onClick={() => handleDelete(b.id)}>
            <TrashBinIcon className="size-5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageBreadcrumb
        pageTitle="Blog"
        links={[{ name: "Blog", path: "/blog" }]}
      />

      <div className="flex justify-end mb-5">
        <Button
          size="sm"
          startIcon={<PlusIcon />}
          onClick={() => {
            setFormData({ title: "", content: "" });
            createModal.openModal();
          }}
        >
          Create Blog
        </Button>
      </div>

      <ComponentCard title="Listing">
        <DataTable
          columns={columns}
          data={data}
          sortCols={sortCols}
          isPagination={true}
          setQueryParams={setQueryParams}
          queryParams={queryParams}
        />
      </ComponentCard>

      {/* CREATE MODAL */}
      <Modal
        isOpen={createModal.isOpen}
        onClose={createModal.closeModal}
        className="max-w-md w-full"
      >
        <div className=" w-full max-w-md mx-auto  rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Create Blog</h2>

          <Label>Title</Label>
          <Input
            name="title"
            placeholder="Enter Title"
            value={formData.title}
            onChange={handleInputChange}
          />

          <Label className="mt-3">Content</Label>
          <Input
            name="content"
            placeholder="Enter Content"
            value={formData.content}
            onChange={handleInputChange}
          />

          <div className="flex justify-end gap-3 mt-6">
            <Button
              size="sm"
              variant="outline"
              onClick={createModal.closeModal}
            >
              Close
            </Button>
            <Button size="sm" onClick={saveData}>
              Save
            </Button>
          </div>
        </div>
      </Modal>

      {/* EDIT MODAL */}
      <Modal
        isOpen={editModal.isOpen}
        onClose={editModal.closeModal}
        className="max-w-md w-full"
      >
        <div className="w-full max-w-md mx-auto  rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Edit Blog</h2>

          <Label>Title</Label>
          <Input
            name="title"
            value={formData.title}
            onChange={handleInputChange}
          />

          <Label className="mt-3">Content</Label>
          <Input
            name="content"
            value={formData.content}
            onChange={handleInputChange}
          />

          <div className="flex justify-end gap-3 mt-6">
            <Button size="sm" variant="outline" onClick={editModal.closeModal}>
              Cancel
            </Button>
            <Button size="sm" onClick={updateBlog}>
              Update
            </Button>
          </div>
        </div>
      </Modal>

      {/* DELETE MODAL */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.closeModal}
        className="max-w-md w-full"
      >
        <div className="w-full max-w-md mx-auto  rounded-lg p-6">
          <h2 className="text-xl font-semibold text-red-600 mb-4">
            Delete Blog
          </h2>
          <p>
            Are you sure you want to delete{" "}
            <strong>{selectedBlog?.title}</strong>?
          </p>

          <div className="flex justify-end gap-3 mt-6">
            <Button
              size="sm"
              variant="outline"
              onClick={deleteModal.closeModal}
            >
              Cancel
            </Button>
            <Button size="sm" onClick={deleteBlog}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
