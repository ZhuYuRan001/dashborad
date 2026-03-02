import { useState } from "react";
import WorkOrderList from "./WorkOrderList";
import ChartView from "./ChartView";
import type { WorkOrder } from "../../pages/data/mock";
import { Button, Row, Col, Space } from "antd";

export default function Dashboard({
  initialData,
  onLogout,
  isAdmin,
}: {
  initialData: WorkOrder[];
  onLogout: () => void;
  isAdmin: boolean;
}) {
  const [data, setData] = useState<WorkOrder[]>(initialData);

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl">工单管理</h2>
        <Space>
          <Button onClick={onLogout}>Logout</Button>
        </Space>
      </div>

      <Row gutter={16} className="mb-6">
        <Col span={14}>
          <WorkOrderList
            data={data}
            onDelete={handleDelete}
            isAdmin={isAdmin}
          />
        </Col>
        <Col span={10}>
          <ChartView data={data} />
        </Col>
      </Row>
    </div>
  );
}
