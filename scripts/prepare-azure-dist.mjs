// Azure App Service's Oryx copy uses rsync --delay-updates. Replacing files
// that already exist at dist/index.html and dist/404.html fails with
// "No such file or directory", and the workflow is marked failed. A copy into
// an empty dist folder succeeds. Node's recursive delete hits ENOTEMPTY on
// this file share, so move the live folder aside instead. Local builds and
// GitHub Actions do not have /home/site/wwwroot, so this does nothing there.
import { execSync } from "node:child_process";
import fs from "node:fs";

const target = "/home/site/wwwroot/dist";

if (!fs.existsSync(target)) {
  process.exit(0);
}

const aside = `/home/site/wwwroot/dist-retired-${Date.now()}`;
try {
  fs.renameSync(target, aside);
  console.log(`Moved the previous Azure dist folder to ${aside}.`);
} catch (error) {
  console.warn(`Could not move ${target} aside: ${error.message}`);
  try {
    execSync(`rm -rf ${target}`, { stdio: "inherit" });
    console.log(`Removed ${target}.`);
  } catch (rmError) {
    console.warn(`Could not remove ${target}. The deploy will still try to copy over it. ${rmError.message}`);
  }
}

if (fs.existsSync(aside)) {
  try {
    execSync(`rm -rf ${aside}`, { stdio: "inherit" });
  } catch {
    console.warn(`Left ${aside} in place. It is not served.`);
  }
}
