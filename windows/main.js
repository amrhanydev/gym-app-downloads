// نسخة ويندوز: غلاف سطح مكتب يفتح نفس التطبيق المنشور، فأي تحديث للموقع يظهر هنا بدون إعادة تثبيت.
const { app, BrowserWindow, shell, session, Menu } = require("electron");

const APP_URL = "https://amr-gym-app.pages.dev/";
const APP_HOSTS = ["amr-gym-app.pages.dev", "amrhanydev.github.io", "supabase.co"];

function isAppUrl(u) {
  try {
    const h = new URL(u).host;
    return APP_HOSTS.some((x) => h === x || h.endsWith("." + x));
  } catch (e) {
    return false;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: "#0F172A",
    title: "Gym App",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });

  Menu.setApplicationMenu(null);

  const allowed = new Set(["media", "geolocation", "notifications", "fullscreen", "clipboard-sanitized-write"]);
  session.defaultSession.setPermissionRequestHandler((wc, permission, callback) => {
    callback(allowed.has(permission));
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event, url) => {
    if (!isAppUrl(url)) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  win.loadURL(APP_URL);
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
