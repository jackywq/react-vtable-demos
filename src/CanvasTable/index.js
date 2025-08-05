import React, { useRef, useEffect, useState } from "react";

const CanvasTable = ({
  data,
  columns,
  width = 800,
  height = 400,
  cellPadding = 10,
  headerColor = "#f0f0f0",
  rowColor = "#ffffff",
  rowHoverColor = "#f8f9fa",
  borderColor = "#dddddd",
}) => {
  // Canvas 元素引用
  const canvasRef = useRef(null);
  // 表格数据状态
  const [tableData, setTableData] = useState(data || []);
  // 鼠标悬停行状态
  const [hoverRow, setHoverRow] = useState(-1);

  // 计算列宽
  const calculateColumnWidths = () => {
    if (!columns || columns.length === 0) return [];

    // 基础列宽计算：平均分配宽度
    const availableWidth = width - cellPadding * 2 * columns.length;
    const baseWidth = availableWidth / columns.length;

    return columns.map((col) => ({
      ...col,
      width: col.width || baseWidth,
    }));
  };

  // 绘制表格
  const drawTable = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const cols = calculateColumnWidths();
    if (cols.length === 0) return;

    // 清空画布
    ctx.clearRect(0, 0, width, height);

    // 计算行高
    const rowHeight = 40;
    const headerHeight = 45;

    // 绘制表头
    ctx.fillStyle = headerColor;
    ctx.fillRect(0, 0, width, headerHeight);

    // 绘制表头文字和边框
    let x = 0;
    cols.forEach((col, index) => {
      // 绘制单元格边框
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1;
      ctx.strokeRect(x, 0, col.width + cellPadding * 2, headerHeight);

      // 绘制文字
      ctx.fillStyle = "#333333";
      ctx.font = "bold 14px Arial";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(col.title, x + cellPadding, headerHeight / 2);

      x += col.width + cellPadding * 2;
    });

    // 绘制数据行
    tableData.forEach((row, rowIndex) => {
      const y = headerHeight + rowIndex * rowHeight;

      // 行背景色（支持悬停效果）
      ctx.fillStyle = hoverRow === rowIndex ? rowHoverColor : rowColor;
      ctx.fillRect(0, y, width, rowHeight);

      // 绘制单元格
      let x = 0;
      cols.forEach((col, colIndex) => {
        // 绘制单元格边框
        ctx.strokeStyle = borderColor;
        ctx.strokeRect(x, y, col.width + cellPadding * 2, rowHeight);

        // 绘制单元格内容
        const cellValue = row[col.field] !== undefined ? row[col.field] : "";
        ctx.fillStyle = "#666666";
        ctx.font = "13px Arial";
        ctx.fillText(cellValue.toString(), x + cellPadding, y + rowHeight / 2);

        x += col.width + cellPadding * 2;
      });
    });
  };

  // 处理鼠标移动事件（用于悬停效果）
  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const headerHeight = 45;
    const rowHeight = 40;

    // 计算悬停的行索引
    if (y > headerHeight) {
      const rowIndex = Math.floor((y - headerHeight) / rowHeight);
      if (rowIndex >= 0 && rowIndex < tableData.length) {
        setHoverRow(rowIndex);
        return;
      }
    }

    setHoverRow(-1);
  };

  // 初始化和重绘逻辑
  useEffect(() => {
    drawTable();

    // 监听窗口大小变化，实现响应式
    const handleResize = () => {
      drawTable();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [tableData, hoverRow]);

  // 刷新表格数据
  const refreshTable = (newData) => {
    setTableData(
      newData || [
        ...Array(5)
          .fill()
          .map((_, i) => ({
            id: i + 1,
            name: `用户${i + 1}`,
            age: 20 + Math.floor(Math.random() * 30),
            position: ["前端开发", "后端开发", "产品经理", "UI设计"][
              Math.floor(Math.random() * 4)
            ],
            department: ["技术部", "产品部", "设计部", "市场部"][
              Math.floor(Math.random() * 4)
            ],
          })),
      ]
    );
  };

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "4px" }}>
      <div
        style={{
          padding: "10px",
          backgroundColor: "#f9f9f9",
          borderBottom: "1px solid #eee",
        }}
      >
        <button
          onClick={() => refreshTable()}
          style={{
            padding: "6px 12px",
            backgroundColor: "#4285f4",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          刷新数据
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseMove={handleMouseMove}
        style={{ display: "block" }}
      />
    </div>
  );
};

// 使用示例
const CanvasTableExample = () => {
  // 列定义
  const columns = [
    { title: "ID", field: "id", width: 60 },
    { title: "姓名", field: "name", width: 100 },
    { title: "年龄", field: "age", width: 60 },
    { title: "职位", field: "position", width: 120 },
    { title: "部门", field: "department", width: 100 },
  ];

  // 初始数据
  const initialData = [
    {
      id: 1,
      name: "张三",
      age: 28,
      position: "前端开发",
      department: "技术部",
    },
    {
      id: 2,
      name: "李四",
      age: 32,
      position: "产品经理",
      department: "产品部",
    },
    {
      id: 3,
      name: "王五",
      age: 45,
      position: "项目经理",
      department: "技术部",
    },
    {
      id: 4,
      name: "赵六",
      age: 36,
      position: "UI设计师",
      department: "设计部",
    },
    {
      id: 5,
      name: "钱七",
      age: 29,
      position: "后端开发",
      department: "技术部",
    },
  ];

  return (
    <div style={{ margin: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>React Canvas 表格示例</h1>
      <CanvasTable
        data={initialData}
        columns={columns}
        width={800}
        height={400}
      />
    </div>
  );
};

export default CanvasTableExample;
