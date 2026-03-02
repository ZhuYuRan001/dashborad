import React from "react";
import ReactECharts from "echarts-for-react";
import type { WorkOrder } from "../../pages/data/mock";

export default function ChartView({ data }: { data: WorkOrder[] }) {
  const groups = React.useMemo(() => {
    const map = new Map<string, number>();
    data.forEach((d) =>
      map.set(d.project, (map.get(d.project) || 0) + d.hours),
    );
    const labels = Array.from(map.keys());
    const values = Array.from(map.values());
    return { labels, values };
  }, [data]);

  const option = {
    title: { text: "Project Hours Distribution" },
    tooltip: {},
    xAxis: { type: "category", data: groups.labels },
    yAxis: { type: "value" },
    series: [
      {
        name: "Hours",
        type: "bar",
        data: groups.values,
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: 320 }} />;
}
