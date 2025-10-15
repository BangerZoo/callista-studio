#!/usr/bin/env node

const { spawn } = require("child_process");
const path = require("path");

const projectRoot = path.join(__dirname, "..");
const extraArgs = process.argv.slice(2);

const pickFlagValue = (shortFlag, longFlag) => {
  const shortIndex = extraArgs.indexOf(shortFlag);
  if (shortIndex !== -1 && extraArgs[shortIndex + 1]) {
    return extraArgs[shortIndex + 1];
  }

  const longIndex = extraArgs.indexOf(longFlag);
  if (longIndex !== -1 && extraArgs[longIndex + 1]) {
    return extraArgs[longIndex + 1];
  }

  const longEquals = extraArgs.find((arg) => arg.startsWith(`${longFlag}=`));
  if (longEquals) {
    const [, value] = longEquals.split("=");
    return value;
  }

  return undefined;
};

const port = pickFlagValue("-p", "--port") || process.env.PORT || "3000";
const rawHost = pickFlagValue("-H", "--hostname") || process.env.HOST || "localhost";
const openHost = rawHost === "0.0.0.0" ? "localhost" : rawHost;
const openUrl = process.env.NEXT_DEV_URL || `http://${openHost}:${port}`;

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const urlHints = [
  openUrl,
  `http://${openHost}:${port}`,
  `http://localhost:${port}`,
  `http://127.0.0.1:${port}`,
];
const urlRegex = new RegExp(urlHints.map(escapeRegExp).join("|"), "i");
const readyRegex = /ready - started server/i;

let nextCli;
try {
  nextCli = require.resolve("next/dist/bin/next", { paths: [projectRoot] });
} catch (error) {
  console.error("[dev-with-open] Unable to resolve Next.js CLI. Did you run npm install?\n", error);
  process.exit(1);
}

const devProcess = spawn(
  process.execPath,
  [nextCli, "dev", ...extraArgs],
  {
    cwd: projectRoot,
    env: process.env,
    stdio: ["inherit", "pipe", "inherit"],
  }
);

let opened = false;

const openBrowser = () => {
  if (opened) {
    return;
  }
  opened = true;
  clearTimeout(fallbackTimer);

  const openWin = () => spawn("cmd", ["/c", "start", "", openUrl], {
    cwd: projectRoot,
    stdio: "ignore",
    detached: true,
  });

  const openMac = () => spawn("open", [openUrl], {
    cwd: projectRoot,
    stdio: "ignore",
    detached: true,
  });

  const openLinux = () => spawn("xdg-open", [openUrl], {
    cwd: projectRoot,
    stdio: "ignore",
    detached: true,
  });

  try {
    const launcher = process.platform === "win32" ? openWin : process.platform === "darwin" ? openMac : openLinux;
    const child = launcher();
    child.unref();
  } catch (error) {
    console.error("[dev-with-open] Failed to open browser:", error.message);
  }
};

const fallbackTimer = setTimeout(openBrowser, 6000);

devProcess.stdout.on("data", (chunk) => {
  process.stdout.write(chunk);
  const text = chunk.toString();
  if (!opened && (readyRegex.test(text) || urlRegex.test(text))) {
    setTimeout(openBrowser, 300);
  }
});

devProcess.on("error", (error) => {
  console.error("[dev-with-open] Failed to start Next.js:", error.message);
  process.exit(error.code || 1);
});

devProcess.on("exit", (code) => {
  clearTimeout(fallbackTimer);
  process.exit(code ?? 0);
});

const forwardSignal = (signal) => {
  if (!devProcess.killed) {
    devProcess.kill(signal);
  }
};

process.on("SIGINT", () => {
  forwardSignal("SIGINT");
});

process.on("SIGTERM", () => {
  forwardSignal("SIGTERM");
});
