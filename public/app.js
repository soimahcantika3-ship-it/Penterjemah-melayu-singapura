const $ = id => document.getElementById(id);
$("translate").addEventListener("click", async () => {
  const text = $("source").value.trim();
  if (!text) { $("status").textContent = "Sila masukkan teks dahulu."; return; }
  $("translate").disabled = true;
  $("status").textContent = "Sedang menterjemah...";
  $("result").value = "";
  try {
    const res = await fetch("/api/translate", {
      method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({text, mode:$("mode").value, style:$("style").value})
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Terjemahan gagal.");
    $("result").value = data.translation;
    $("status").textContent = "Siap. Sila semak hasil sebelum menghantarnya.";
  } catch (e) {
    $("status").textContent = e.message + " Pastikan pelayan dan API sudah disediakan.";
  } finally { $("translate").disabled = false; }
});
$("clear").addEventListener("click", () => { $("source").value=""; $("result").value=""; $("status").textContent=""; });
$("copy").addEventListener("click", async () => {
  if (!$("result").value) return;
  try { await navigator.clipboard.writeText($("result").value); $("status").textContent="Hasil berjaya disalin."; }
  catch { $("result").select(); document.execCommand("copy"); $("status").textContent="Hasil disalin."; }
});