const filterButtons = document.querySelectorAll(".filter-btn");
const libraryCards = document.querySelectorAll("#library-grid .card");

for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.filter || "all";
    for (const other of filterButtons) {
      other.classList.toggle("is-active", other === btn);
    }
    for (const card of libraryCards) {
      const match = selected === "all" || card.dataset.category === selected;
      card.hidden = !match;
    }
  });
}

const probeBtn = document.getElementById("probe-btn");
const probeOutput = document.getElementById("probe-output");

async function loadEdgeInfo() {
  if (!probeOutput) return;
  const loading = probeBtn?.dataset.loading || "Loading...";
  probeOutput.textContent = loading;
  try {
    const response = await fetch("/api/edge-info", { headers: { accept: "application/json" } });
    const text = await response.text();
    probeOutput.textContent = text;
  } catch (err) {
    probeOutput.textContent = `Error: ${err instanceof Error ? err.message : String(err)}`;
  }
}

if (probeBtn) {
  probeBtn.addEventListener("click", () => {
    void loadEdgeInfo();
  });
  void loadEdgeInfo();
}
