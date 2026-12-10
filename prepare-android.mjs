import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const mode = process.argv[2] || "--web";

if (mode === "--web") {
  const www = path.resolve("www");
  fs.rmSync(www, { recursive: true, force: true });
  fs.mkdirSync(www, { recursive: true });
  for (const f of ["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "sw.js"]) {
    if (fs.existsSync(f)) {
      fs.copyFileSync(f, path.join(www, f));
    }
  }
  console.log("Đã chuẩn bị thư mục www/ cho Capacitor.");
}

if (mode === "--android") {
  // 1. Chèn quyền thông báo chính xác vào AndroidManifest.xml
  const manifestPath = path.resolve("android/app/src/main/AndroidManifest.xml");
  let xml = fs.readFileSync(manifestPath, "utf8");
  const perms = [
    "android.permission.POST_NOTIFICATIONS",
    "android.permission.SCHEDULE_EXACT_ALARM",
    "android.permission.USE_EXACT_ALARM",
    "android.permission.RECEIVE_BOOT_COMPLETED",
    "android.permission.VIBRATE"
  ];
  const toAdd = perms
    .filter((p) => !xml.includes(p))
    .map((p) => `    <uses-permission android:name="${p}" />`)
    .join("\n");
  if (toAdd) {
    xml = xml.replace("<application", `${toAdd}\n\n    <application`);
    fs.writeFileSync(manifestPath, xml, "utf8");
    console.log("Đã thêm quyền thông báo vào AndroidManifest.xml.");
  }

  // 2. Tạo icon app Android từ icon-512.png (dùng ImageMagick convert có sẵn trên ubuntu-latest)
  if (fs.existsSync("icon-512.png")) {
    const resDir = path.resolve("android/app/src/main/res");
    const sizes = {
      "mipmap-mdpi": 48,
      "mipmap-hdpi": 72,
      "mipmap-xhdpi": 96,
      "mipmap-xxhdpi": 144,
      "mipmap-xxxhdpi": 192
    };
    for (const [folder, size] of Object.entries(sizes)) {
      const dir = path.join(resDir, folder);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      for (const name of ["ic_launcher.png", "ic_launcher_round.png", "ic_launcher_foreground.png"]) {
        const dest = path.join(dir, name);
        try {
          execSync(`convert icon-512.png -resize ${size}x${size} "${dest}"`, { stdio: "ignore" });
        } catch {
          fs.copyFileSync("icon-512.png", dest);
        }
      }
    }
    // Xóa adaptive icon XML mặc định nếu có để Android dùng thẳng ic_launcher.png
    const anydpi = path.join(resDir, "mipmap-anydpi-v26");
    if (fs.existsSync(anydpi)) {
      fs.rmSync(anydpi, { recursive: true, force: true });
    }
    console.log("Đã cập nhật biểu tượng app Android từ icon-512.png.");
  }
}
