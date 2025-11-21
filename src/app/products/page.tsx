"use client";

import { useTable, List, FilterDropdown, EditButton, ShowButton, DeleteButton } from "@refinedev/antd";
import { Table, Input, Card, Typography, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { BaseRecord } from "@refinedev/core";

export default function ProductsListPage() {
  const { tableProps, filters, sorters } = useTable({
    resource: "products",
    syncWithLocation: true,
    pagination: {
      pageSize: 5, // default page size
    },
  });

  const alertID = (id: string) => {
    alert(id);
  }


  return (
    <List>
      <Table {...tableProps} rowKey="_id">
        <Table.Column dataIndex="_id" title={"ID"} />
        <Table.Column dataIndex="title" title={"title"} />
        <Table.Column
          title={"Actions"}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space>
              <EditButton hideText size="small" recordItemId={record._id} />
              <ShowButton hideText size="small" recordItemId={record._id} />
              <DeleteButton hideText size="small" recordItemId={record._id} />
            </Space>
          )}
        />
      </Table>
    </List>
  );
}
