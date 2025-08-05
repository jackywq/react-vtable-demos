// 表格数据源
export const data = [
  { id: 1, name: "张三", age: 28, department: "技术部", salary: 15000 },
  { id: 2, name: "李四", age: 32, department: "市场部", salary: 12000 },
  { id: 3, name: "王五", age: 25, department: "产品部", salary: 13500 },
  { id: 4, name: "赵六", age: 35, department: "技术部", salary: 18000 },
  { id: 5, name: "钱七", age: 29, department: "财务部", salary: 14000 },
];

// 列配置
export const columns = [
  {
    title: "ID",
    field: "id",
    width: 80,
    align: "center",
  },
  {
    title: "姓名",
    field: "name",
    width: 120,
    align: "center",
  },
  {
    title: "年龄",
    field: "age",
    width: 80,
    align: "center",
  },
  {
    title: "部门",
    field: "department",
    width: 120,
    align: "center",
  },
  {
    title: "薪资",
    field: "salary",
    width: 120,
    align: "right",
    format: (value) => `¥${value.toLocaleString()}`, // 格式化薪资显示
  },
];
