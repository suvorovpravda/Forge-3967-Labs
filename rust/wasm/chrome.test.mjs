// Feed the v2 export on stdin. Serve only the test inputs on ephemeral loopback.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { text } from "node:stream/consumers";

const chrome = process.env.CHROME || "google-chrome";
const wasm = "/rust/target/wasm32-unknown-unknown/release/examples/budget_wasm.wasm";
const page = "/rust/wasm/browser.html";
function file(path, type) {
  return [path, { type, body: readFileSync(new URL("../.." + path, import.meta.url)) }];
}

const files = new Map([
  file(page, "text/html"),
  file("/rust/wasm/bridge.mjs", "text/javascript"),
  file("/rust/wasm/corpus.mjs", "text/javascript"),
  file("/rust/wasm/replay.mjs", "text/javascript"),
  file("/tests/fixtures/budget_vectors.json", "application/json"),
  file(wasm, "application/wasm"),
  ["/rust/wasm/corpus-v2.json", { type: "application/json", body: readFileSync(0) }],
]);
const hash = createHash("sha256").update(files.get(wasm).body).digest("hex");

let address, browser, report;
const server = createServer(async (req, res) => {
  if (req.headers.host !== address) return res.writeHead(403).end();
  if (req.method === "POST" && req.url === "/report" &&
      req.headers.origin === "http://" + address && Number(req.headers["content-length"]) < 65536) {
    report = await text(req);
    res.writeHead(204).end();
    // Ask only this child to close cleanly so Chrome finishes writing NetLog.
    browser.stdio[3].write('{"id":1,"method":"Browser.close"}\0');
    return;
  }
  if (req.method !== "GET" || !files.has(req.url)) {
    res.writeHead(404).end();
    return;
  }
  const { type, body } = files.get(req.url);
  res.writeHead(200, { "Content-Type": type }).end(body);
});

// Distinguish Chrome's own blocked startup jobs from HTTP requests actually sent.
function checkNetwork({ constants, events }, address) {
  const types = constants.logEventTypes;
  assert(Number.isInteger(types.UDP_BYTES_SENT), "Unknown NetLog event format");
  const { PHASE_BEGIN, PHASE_END } = constants.logEventPhase;
  const origin = "http://" + address;
  const requests = new Map();
  const sockets = new Set();
  const sent = [];
  const blocked = new Set();
  let blockedJobs = 0;
  let udpConnects = 0;
  let socketWrites = 0;

  for (const { type, phase, source, params } of events) {
    if (type === types.URL_REQUEST_START_JOB && phase === PHASE_BEGIN) {
      const url = new URL(params.url);
      if (url.origin === origin) {
        requests.set(source.id, url.pathname);
      } else {
        assert.equal(params.initiator, "not an origin", "Unexpected external request");
        blocked.add(source.id);
      }
    }
    if (type === types.URL_REQUEST_START_JOB && phase === PHASE_END && blocked.has(source.id)) {
      assert.equal(params?.net_error, constants.netError.ERR_NAME_NOT_RESOLVED);
      blocked.delete(source.id);
      blockedJobs++;
    }
    if (type === types.HTTP_TRANSACTION_SEND_REQUEST_HEADERS) {
      assert(requests.has(source.id), "Non-loopback HTTP send");
      sent.push(requests.get(source.id));
    }
    if (type === types.TCP_CONNECT_ATTEMPT && phase === PHASE_BEGIN) {
      assert.equal(params.address, address, "Unexpected TCP destination");
      sockets.add(source.id);
    }
    if (type === types.SOCKET_BYTES_SENT) {
      assert(sockets.has(source.id), "Write to an unverified socket");
      socketWrites++;
    }
    if (type === types.UDP_CONNECT && phase === PHASE_BEGIN) udpConnects++;
    assert.notEqual(type, types.UDP_BYTES_SENT, "Unexpected UDP send");
  }
  assert.equal(blocked.size, 0, "Unresolved background job");
  assert(socketWrites > 0, "Missing socket evidence");
  assert.deepEqual(sent.sort(), [...files.keys(), "/report"].sort());
  console.log(`NetLog: ${sent.length} loopback HTTP requests, 0 external HTTP sends`);
  console.log(`TCP writes: ${socketWrites} loopback, 0 other. UDP connects: ${udpConnects}, 0 sends`);
  console.log(`Chrome background jobs blocked at name resolution: ${blockedJobs}`);
}

const temp = mkdtempSync(join(tmpdir(), "budget-chrome-"));
try {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  address = "127.0.0.1:" + server.address().port;
  const netlog = join(temp, "netlog.json");
  browser = spawn(chrome, [
    "--headless", "--remote-debugging-pipe", "--user-data-dir=" + join(temp, "profile"),
    "--no-first-run", "--no-default-browser-check", "--disable-extensions",
    "--disable-background-networking", "--disable-component-update", "--disable-sync",
    "--disable-default-apps", "--no-proxy-server",
    "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1",
    "--log-net-log=" + netlog,
    "http://" + address + page + "#report",
  ], { timeout: 30000, stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });
  const [code, signal] = await once(browser, "close");
  assert.equal(code, 0, `Chrome exited with ${signal || code}`);
  assert(report?.endsWith("PASS: all 212 browser parity cases"), report || "No report");
  assert.equal(report.split("\n")[1], "WASM SHA-256: " + hash);
  assert.equal(report.match(/^(decoded|raw-v2) \S+ (pass|reject)$/gm)?.length, 212);
  checkNetwork(JSON.parse(readFileSync(netlog, "utf8")), address);
  console.log(report);
} finally {
  server.close();
  rmSync(temp, { recursive: true, force: true, maxRetries: 3 });
}
