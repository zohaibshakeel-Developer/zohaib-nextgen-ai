document.getElementById("btn").addEventListener("click", async () => {
  const prompt = document.getElementById("input").value;

  const response = await fetch("/api/genrate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ prompt })
  });

  const result = await response.json();

  document.getElementById("output").innerText = result.reply;
});
