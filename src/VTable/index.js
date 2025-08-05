import React, { useRef, useEffect } from "react";
import * as VTable from "@visactor/vtable";
// 确保constant文件存在且格式正确
import { data as tableData, columns as tableColumns } from "./constant";

const VTableComponent = () => {
  const tableContainerRef = useRef(null);
  const tableInstanceRef = useRef(null);

  useEffect(() => {
    // 确保容器存在且数据有效
    if (!tableContainerRef.current || !tableData || !tableColumns) {
      return;
    }

    // 表格配置项
    const tableOption = {
      records: tableData,
      columns: tableColumns,
      widthMode: "standard",
      width: "100%",
      height: 500,
      border: {
        horizontal: true,
        vertical: true,
        cell: true,
      },
      // 增加调试信息
      debug: false,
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

export default VTableComponent;
