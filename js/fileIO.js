function saveAgents() {
  const blob = new Blob([JSON.stringify(agents, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "agents.json";
  link.click();
}

function loadAgents(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      agents = JSON.parse(e.target.result);
      updateAgentTable();
    } catch (err) {
      alert("File JSON không hợp lệ.");
    }
  };
  reader.readAsText(file);
}
