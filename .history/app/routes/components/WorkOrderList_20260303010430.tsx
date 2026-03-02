import { Table, Button, Popconfirm, Tag } from "antd";
import type { WorkOrder } from "../../pages/data/mock";

export default function WorkOrderList({
  data,
  onDelete,
  isAdmin,
}: {
  data: WorkOrder[];
  onDelete: (id: string) => void;
  isAdmin: boolean;
}) {
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Project", dataIndex: "project", key: "project" },
    {
      title: "Overtime",
      dataIndex: "overtime",
      key: "overtime",
      render: (v: boolean) => (v ? <Tag color="red">Yes</Tag> : <Tag> No</Tag>),
    },
    { title: "Hours", dataIndex: "hours", key: "hours" },
    { title: "Created At", dataIndex: "created_at", key: "created_at" },
  ];

  if (isAdmin) {
    columns.push({
      title: "Actions",
      key: "actions",
      render: (_: any, record: WorkOrder) => (
        <Popconfirm title="确认删除?" onConfirm={() => onDelete(record.id)}>
          <Button danger size="small">
            Delete
          </Button>
        </Popconfirm>
      ),
    });
  }

  return (
    <Table rowKey="id" dataSource={data} columns={columns} pagination={false} />
  );
}
