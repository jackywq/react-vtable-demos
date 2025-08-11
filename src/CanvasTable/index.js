import React, { useState, useRef, useEffect } from "react";

// 生成模拟数据
const generateData = (count) => {
  const data = [];
  for (let i = 1; i <= count; i++) {
    data.push({
      id: i,
      name: `用户${i}`,
      email: `user${i}@example.com`,
      phone: `1${Math.floor(Math.random() * 1000000000)
        .toString()
        .padStart(10, "0")}`,
      address: `城市${i % 100} 街道${i % 1000}号`,
      company: `公司${i % 50}`,
      balance: (Math.random() * 1000000).toFixed(2),
      status: ["活跃", "暂停", "关闭"][i % 3],
    });
  }
  return data;
};

const CanvasTable = ({
  data = [],
  columns,
  rowHeight = 40,
  headerHeight = 50,
}) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [visibleRows, setVisibleRows] = useState(0);
  const [tableWidth, setTableWidth] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);
  const devicePixelRatioRef = useRef(1);

  // 计算可见行范围
  const calculateVisibleRange = () => {
    if (!containerRef.current || !data || data.length === 0) {
      return { startIndex: 0, endIndex: 0 };
    }

    const containerHeight = containerRef.current.clientHeight;
    const visibleRowCount = Math.ceil(containerHeight / rowHeight) + 2;
    const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight));
    const endIndex = Math.min(data.length - 1, startIndex + visibleRowCount);

    return { startIndex, endIndex };
  };

  // 绘制表格 - 优化版本
  const drawTable = () => {
    const canvas = canvasRef.current;
    if (!canvas || !containerRef.current || !data || data.length === 0) return;

    const ctx = canvas.getContext("2d");
    const { startIndex, endIndex } = calculateVisibleRange();

    // 清除画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 重置变换并设置高清渲染
    ctx.setTransform(
      devicePixelRatioRef.current,
      0,
      0,
      devicePixelRatioRef.current,
      0,
      0
    );

    // 绘制表头
    ctx.fillStyle = "#2c3e50";
    ctx.fillRect(0, 0, tableWidth, headerHeight);

    let x = 0;
    columns.forEach((column, colIndex) => {
      const colWidth = column.width;

      // 表头文字 - 增大字号确保清晰
      ctx.fillStyle = "#ffffff";
      ctx.font = 'bold 16px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.fillText(column.title, x + colWidth / 2, headerHeight / 2);

      // 列分隔线
      if (colIndex < columns.length - 1) {
        ctx.beginPath();
        ctx.strokeStyle = "#34495e";
        ctx.lineWidth = 1;
        ctx.moveTo(x + colWidth, 0);
        ctx.lineTo(x + colWidth, headerHeight);
        ctx.stroke();
      }

      x += colWidth;
    });

    // 绘制行
    const visibleRows = [];
    let y = headerHeight;

    for (let i = startIndex; i <= endIndex; i++) {
      if (i < 0 || i >= data.length) continue;

      const row = data[i];
      const rowY = y + (i - startIndex) * rowHeight;

      // 行背景色
      ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#f8f9fa";
      ctx.fillRect(0, rowY, tableWidth, rowHeight);

      // 行分隔线
      ctx.beginPath();
      ctx.strokeStyle = "#e0e0e0";
      ctx.lineWidth = 1;
      ctx.moveTo(0, rowY + rowHeight);
      ctx.lineTo(tableWidth, rowY + rowHeight);
      ctx.stroke();

      // 绘制单元格
      let cellX = 0;
      columns.forEach((column, colIndex) => {
        const colWidth = column.width;

        // 单元格内容 - 增大字号确保清晰
        ctx.fillStyle = "#333333";
        ctx.font = '14px "PingFang SC", "Microsoft YaHei", sans-serif';
        ctx.textBaseline = "middle";
        ctx.textAlign = column.align || "left";

        const textX =
          column.align === "center"
            ? cellX + colWidth / 2
            : column.align === "right"
            ? cellX + colWidth - 10
            : cellX + 12;

        // 获取单元格文本
        let text = String(row[column.dataKey] || "");

        // 对于余额列，添加货币符号
        if (column.dataKey === "balance") {
          text = `¥${text}`;
        }

        // 文本裁剪防止溢出
        const maxTextWidth = colWidth - 20;
        let textWidth = ctx.measureText(text).width;

        // 如果文本过长，进行裁剪
        if (textWidth > maxTextWidth) {
          let truncatedText = text;
          while (
            ctx.measureText(truncatedText + "...").width > maxTextWidth &&
            truncatedText.length > 1
          ) {
            truncatedText = truncatedText.substring(
              0,
              truncatedText.length - 1
            );
          }
          text = truncatedText + "...";
        }

        ctx.fillText(text, textX, rowY + rowHeight / 2);

        // 列分隔线
        if (colIndex < columns.length - 1) {
          ctx.beginPath();
          ctx.strokeStyle = "#e0e0e0";
          ctx.lineWidth = 1;
          ctx.moveTo(cellX + colWidth, rowY);
          ctx.lineTo(cellX + colWidth, rowY + rowHeight);
          ctx.stroke();
        }

        cellX += colWidth;
      });

      visibleRows.push(i);
    }

    setVisibleRows(visibleRows.length);
  };

  // 初始化Canvas尺寸 - 优化版本
  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const dpr = window.devicePixelRatio || 1;
    devicePixelRatioRef.current = dpr;

    // 设置Canvas尺寸
    const width = container.clientWidth;
    const height = container.clientHeight;
    setTableWidth(width);
    setContainerHeight(height);

    const canvas = canvasRef.current;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // 初始绘制
    drawTable();

    // 添加窗口大小变化的监听器
    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      setTableWidth(newWidth);
      setContainerHeight(newHeight);

      canvas.width = newWidth * dpr;
      canvas.height = newHeight * dpr;
      canvas.style.width = `${newWidth}px`;
      canvas.style.height = `${newHeight}px`;

      drawTable();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // 处理滚动事件
  useEffect(() => {
    if (!containerRef.current) return;

    const handleScroll = (e) => {
      setScrollTop(e.target.scrollTop);
    };

    const container = containerRef.current;
    container.addEventListener("scroll", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // 数据或滚动位置变化时重绘
  useEffect(() => {
    drawTable();
  }, [data, scrollTop, tableWidth, containerHeight]);

  // 计算总高度
  const totalHeight = data.length * rowHeight + headerHeight;

  return (
    <div style={{ position: "relative", height: "100%", width: "100%" }}>
      <div
        ref={containerRef}
        style={{
          height: "100%",
          width: "100%",
          overflow: "auto",
          position: "relative",
          border: "1px solid #ddd",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          backgroundColor: "#fff",
        }}
      >
        <div style={{ height: totalHeight, width: "100%" }}>
          <canvas
            ref={canvasRef}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 10,
            }}
          />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "10px",
          right: "10px",
          backgroundColor: "rgba(0,0,0,0.7)",
          color: "white",
          padding: "6px 12px",
          borderRadius: "4px",
          fontSize: "14px",
          zIndex: 20,
        }}
      >
        显示: {visibleRows}行 / 总数: {data.length.toLocaleString()}行
      </div>
    </div>
  );
};

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataSize, setDataSize] = useState(1000000); // 默认100万条数据

  // 列配置 - 增加列宽
  const columns = [
    { title: "ID", dataKey: "id", width: 80 },
    { title: "姓名", dataKey: "name", width: 120 },
    { title: "邮箱", dataKey: "email", width: 220 },
    { title: "电话", dataKey: "phone", width: 140 },
    { title: "地址", dataKey: "address", width: 220 },
    { title: "公司", dataKey: "company", width: 120 },
    { title: "余额", dataKey: "balance", width: 120, align: "right" },
    { title: "状态", dataKey: "status", width: 80, align: "center" },
  ];

  // 生成数据
  const generateTableData = () => {
    setLoading(true);
    setTimeout(() => {
      const generatedData = generateData(dataSize);
      setData(generatedData);
      setLoading(false);
    }, 300);
  };

  // 初始化数据
  useEffect(() => {
    generateTableData();
  }, [dataSize]);

  return (
    <div
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <h1
        style={{ textAlign: "center", color: "#2c3e50", marginBottom: "10px" }}
      >
        Canvas百万级数据表格渲染
      </h1>
      <p
        style={{ textAlign: "center", color: "#7f8c8d", marginBottom: "30px" }}
      >
        使用React + Canvas实现高性能大数据渲染方案
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={generateTableData}
          style={{
            padding: "10px 20px",
            background: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          重新生成数据
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label style={{ color: "#2c3e50" }}>数据量:</label>
          <select
            value={dataSize}
            onChange={(e) => setDataSize(Number(e.target.value))}
            style={{
              padding: "8px 12px",
              borderRadius: "4px",
              border: "1px solid #ddd",
            }}
          >
            <option value={10000}>10,000 行</option>
            <option value={100000}>100,000 行</option>
            <option value={500000}>500,000 行</option>
            <option value={1000000}>1,000,000 行</option>
          </select>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#f8f9fa",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          marginBottom: "20px",
        }}
      >
        <h3 style={{ marginTop: 0, color: "#2c3e50" }}>技术亮点：</h3>
        <ul style={{ paddingLeft: "20px", color: "#34495e" }}>
          <li>使用Canvas进行高性能渲染，避免DOM操作瓶颈</li>
          <li>实现虚拟滚动技术，只渲染可视区域内容</li>
          <li>支持高清显示，根据设备像素比自动调整渲染精度</li>
          <li>智能数据加载，百万数据即时响应</li>
          <li>支持动态列宽和文本对齐方式</li>
        </ul>
      </div>

      <div
        style={{
          height: "600px",
          position: "relative",
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              color: "#7f8c8d",
              fontSize: "18px",
            }}
          >
            正在生成 {dataSize.toLocaleString()} 条数据...
          </div>
        ) : (
          <CanvasTable
            data={data}
            columns={columns}
            rowHeight={40}
            headerHeight={50}
          />
        )}
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#e8f4fd",
          borderRadius: "8px",
          color: "#2980b9",
          fontSize: "14px",
        }}
      >
        <strong>性能说明：</strong>{" "}
        此表格通过虚拟滚动技术仅渲染可视区域内的行（通常为20-30行），
        无论总数据量是1万行还是100万行，实际渲染开销基本相同。
      </div>
    </div>
  );
};

export default App;
