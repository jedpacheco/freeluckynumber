// Azure App Service's Oryx copy uses rsync --delay-updates. On a second deploy
// that rename fails for files that already exist at dist/index.html and
// dist/404.html ("No such file or directory"), and the workflow is marked
// failed even though new route folders were copied. A first deploy into an
// empty dist folder succeeds. Remove the live dist tree before this build's
// output is copied. Local builds do not have /home/site/wwwroot, so this is a
// no-op on a developer machine and in GitHub Actions.
import fs from "node:fs";

const target = "/home/site/wwwroot/dist";

try {
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
    console.log("Removed the previous Azure dist folder so this deploy can copy a fresh tree.");
  }
} catch (error) {
  console.warn(`Could not remove ${target}. The deploy will still try to copy over it. ${error.message}`);
}
