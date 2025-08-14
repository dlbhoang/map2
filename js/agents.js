window.agents = [
  {
    name: "Mục tiêu",
    color: "#e74c3c",
    time: "07:00",
    route: [
      "44 Yết Kiêu",
      "30 Trần Bình Trọng",
      "Số 3 Nguyễn Thượng Hiền",
      "15 Trần Bình Trọng",
      "44-46 Trần Phú",
      "112 Lê Duẩn",
      "39 Đặng Vũ Hỷ",
      "Số 9 Trần Bình",
      "Số 1 Lê Đức Thọ",
      "99 Nguyễn Tuân",
      "497 Nguyễn Trãi",
      "Số 1 Phạm Ngũ Lão",
      "25 Tông Đàn",
      "54 Trần Hưng Đạo",
      "48 Lý Thường Kiệt",
      "22 Hùng Vương",
      "Số 1 Lê Quang Đạo",
      "80 Trần Quốc Hoàn",
      "Số 1A Quan Hoa",
      "1150 đường Láng",
      "Lô E2 - kdt mới Cầu Giấy",
      "Số 1 Vũ Hữu",
      "280B Lạc Long Quân",
      "Ngõ 84 Phương Canh",
      "Số 88 đường Xuân Phương",
      "Số 1A Kiều Mai",
      "278 Lương Thế Vinh",
      "Số 9 Phạm Văn Bạch",
      "47 Phạm Văn Đồng",
      "Số 30 Phạm Văn Đồng",
      "Số 32 Cát Linh",
      "Số 49 Lý Thái Tổ",
      "Số 3, ngõ 321 Vĩnh Hưng",
      "Số 28 Trần Hưng Đạo",
      "135 Nguyễn Phong Sắc",
      "60 Nguyễn Văn Huyên",
      "Số 10 Chùa Bộc",
      "504 Xã Đàn"
    ]
  }
];

function updateAgentTable() {
  const tbody = document.querySelector("#agentTable tbody");
  tbody.innerHTML = "";
  window.agents.forEach((agent, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${agent.name}</td>
      <td><div style="background:${agent.color}"></div></td>
      <td>${agent.time}</td>
      <td>${agent.route.length}</td>
      <td><button onclick="removeAgent(${index})">❌</button></td>
    `;
    tbody.appendChild(row);
  });
}

function addAgent() {
  const name = document.getElementById("agentName").value.trim();
  const color = document.getElementById("agentColor").value;
  const time = document.getElementById("agentTime").value;
  const route = document.getElementById("agentRoute").value.trim().split("\n").filter(x => x);

  if (!name || route.length < 2) {
    alert("Nhập ít nhất 2 địa điểm.");
    return;
  }

  window.agents.push({ name, color, time, route });
  updateAgentTable();

  document.getElementById("agentName").value = "";
  document.getElementById("agentRoute").value = "";
}

function removeAgent(index) {
  window.agents.splice(index, 1);
  updateAgentTable();
}
