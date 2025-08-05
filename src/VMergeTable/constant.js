// 表格数据源
export const data = [
  {
    group: "Human Resources Department",
    total_children: 30,
    monthly_expense: "$45000",
    new_hires_this_month: 6,
    resignations_this_month: 3,
    complaints_and_suggestions: 2,
    vtableMerge: true,
    vtableMergeName: "Human Resources Department(merge)",
    children: [
      {
        group: "Recruiting Group",
        vtableMerge: true,
        vtableMergeName: "Recruiting Group(merge)",
        children: [
          {
            group: "John Smith",
            position: "Recruiting Manager",
            salary: "$8000",
          },
          {
            group: "Emily Johnson",
            position: "Recruiting Supervisor",
            salary: "$6000",
          },
          {
            group: "Michael Davis",
            position: "Recruiting Specialist",
            salary: "$4000",
          },
        ],
        total_children: 15,
        monthly_expense: "$25000",
        new_hires_this_month: 4,
        resignations_this_month: 2,
        complaints_and_suggestions: 1,
      },
      {
        group: "Training Group",
        vtableMerge: true,
        vtableMergeName: "Training Group(merge)",
        children: [
          {
            group: "Jessica Brown",
            position: "Training Manager",
            salary: "$8000",
          },
          {
            group: "Andrew Wilson",
            position: "Training Supervisor",
            salary: "$6000",
          },
        ],
        total_children: 15,
        monthly_expense: "$20000",
        new_hires_this_month: 2,
        resignations_this_month: 1,
        complaints_and_suggestions: 1,
      },
    ],
  },
];

// 列配置
export const columns = [
  {
    field: "group",
    title: "department",
    width: "auto",
    tree: true,
  },
  {
    field: "total_children",
    title: "memebers count",
    width: "auto",
    fieldFormat(rec) {
      if (rec?.["position"]) {
        return `position:  ${rec["position"]}`;
      } else return rec?.["total_children"];
    },
  },
  {
    field: "monthly_expense",
    title: "monthly expense",
    width: "auto",
    fieldFormat(rec) {
      if (rec?.["salary"]) {
        return `salary:  ${rec["salary"]}`;
      } else return rec?.["monthly_expense"];
    },
  },
  {
    field: "new_hires_this_month",
    title: "new hires this month",
    width: "auto",
  },
  {
    field: "resignations_this_month",
    title: "resignations this month",
    width: "auto",
  },
  {
    field: "complaints_and_suggestions",
    title: "recived complaints counts",
    width: "auto",
  },
];
