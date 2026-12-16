const checks = document.querySelector("#checks");
const overall = document.querySelector("#overall");
const details = document.querySelector("#details");

function row(name, value, good) {
  return `<div class="check"><span>${name}</span><b style="color:${good ? "#75dfb0" : "#ff9aaa"}">${value}</b></div>`;
}

async function runChecks() {
  const wasm = typeof WebAssembly === "object";
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  const gpu = !!navigator.gpu;
  let network = false;
  let health = null;
  try {
    const response = await fetch("/api/health", { cache: "no-store" });
    network = response.ok;
    health = await response.json();
  } catch (_) {}

  checks.innerHTML = [
    row("Browser environment", navigator.userAgent.includes("Safari") ? "Safari / WebKit" : "Detected", true),
    row("WebAssembly", wasm ? "Available" : "Unavailable", wasm),
    row("WebGL", gl ? "Available" : "Unavailable", !!gl),
    row("WebGPU", gpu ? "Available" : "Not exposed", gpu),
    row("Network to this site", network ? "Worker reachable" : "Failed", network)
  ].join("");

  overall.textContent = network && wasm && !!gl ? "BASIC CHECKS PASSED" : "CHECK FAILED";
  details.hidden = false;
  details.textContent = JSON.stringify({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    hardwareConcurrency: navigator.hardwareConcurrency ?? null,
    deviceMemory: navigator.deviceMemory ?? null,
    maxTouchPoints: navigator.maxTouchPoints,
    viewport: `${innerWidth}x${innerHeight}`,
    devicePixelRatio,
    secureContext: isSecureContext,
    wasm, webgl: !!gl, webgpu: gpu, workerHealth: health
  }, null, 2);
}
document.querySelector("#check").addEventListener("click", runChecks);
runChecks();
