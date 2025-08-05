import React, { useRef, useEffect } from "react";
import * as VTable from "@visactor/vtable";
import { columns, data } from "./constant";

const VirtualScrollTable = () => {
  const tableInstanceRef = useRef(null);
  const tableContainerRef = useRef(null);

  useEffect(() => {
    const tableOption = {
      records: data,
      columns,
      width: "100%",
      height: 400,
      // 开启虚拟滚动
      virtual: true,
      virtualHeight: 50, // 每个单元格的高度，根据实际情况调整
      virtualBatchSize: 200, // 每次加载的虚拟数据量，可根据性能调整
      border: {
        horizontal: true,
        vertical: true,
        cell: true,
      },
    };

    // 尝试创建表格实例
    try {
      tableInstanceRef.current = new VTable.ListTable(
        tableContainerRef.current,
        tableOption
      );
      console.log("VTable 实例创建成功");
    } catch (error) {
      console.error("VTable 实例创建失败:", error);
    }

    // 清理函数 - 安全销毁实例
    return () => {
      if (tableInstanceRef.current) {
        // 兼容不同版本的销毁方法
        if (typeof tableInstanceRef.current.destroy === "function") {
          tableInstanceRef.current.destroy();
        } else if (typeof tableInstanceRef.current.dispose === "function") {
          tableInstanceRef.current.dispose();
        }
        tableInstanceRef.current = null;
        console.log("VTable 实例已销毁");
      }
    };
  }, []); // 空依赖确保只执行一次

  return (
    <div
      ref={tableContainerRef}
      style={{
        width: "100%",
        height: "500px",
        margin: "20px auto",
        border: "1px solid #eee",
        borderRadius: "4px",
      }}
    />
  );
};

export default VirtualScrollTable;
