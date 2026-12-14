// Azure App Service's Oryx copy uses rsync --delay-updates. Replacing a file
// that already exists under dist/ fails with "No such file or directory", and
// the workflow is marked failed. A copy into an empty dist folder succeeds.
// Renaming the folder can fail with EACCES on this file share, and one rm -rf
// reports "Directory not empty" while the files are still there. Delete every
// file and retry. Local builds and GitHub Actions do not have
// /home/site/wwwroot, so this does nothing there.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const target = "/home/site/wwwroot/dist";

if (!fs.existsSync(target)) {
  process.exit(0);
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function snapshot(dir) {
  const files = [];
  const dirs = [];
  const walk = (current) => {
    let entries = [];
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch (error) {
      console.warn(`Could not list ${current}: ${error.message}`);
      return;
    }
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        dirs.push(full);
      } else {
        files.push(full);
      }
    }
  };
  walk(dir);
  return { files, dirs };
}

function removeOne(file, isDir) {
  if (!isDir) {
    try {
      fs.chmodSync(file, 0o666);
    } catch {
      // A read-only file can still be unlinked when the directory is writable.
    }
  }
  try {
    if (isDir) fs.rmdirSync(file);
    else fs.unlinkSync(file);
    return true;
  } catch (error) {
    return error.code === "ENOENT";
  }
}

// Azure Files can keep a name in the directory listing after the file itself is
// gone. unlink and find then say "No such file or directory", and rsync fails
// on the same name. Writing the name again creates a real file we can remove.
function healGhost(file) {
  const stale = `${file}.stale-${Date.now()}`;
  try {
    fs.renameSync(file, stale);
    try {
      fs.unlinkSync(stale);
    } catch {
      // The renamed file is not served. The original name is what blocks rsync.
    }
  } catch (error) {
    console.warn(`Could not rename ${file}: ${error.code || ""} ${error.message}`);
  }
  if (!snapshot(path.dirname(file)).files.includes(file)) return true;
  try {
    const fd = fs.openSync(file, "w");
    fs.closeSync(fd);
    fs.unlinkSync(file);
  } catch (error) {
    const bytes = Buffer.from(path.basename(file)).toString("hex");
    console.warn(`Could not recreate ${file} (${bytes}): ${error.code || ""} ${error.message}`);
    return false;
  }
  return !snapshot(path.dirname(file)).files.includes(file);
}

function findDelete(dir) {
  try {
    execFileSync("find", [dir, "-mindepth", "1", "-depth", "-delete"], { stdio: "inherit" });
  } catch (error) {
    console.warn(`find -delete did not clear ${dir}: ${error.message}`);
  }
}

function emptyTree(dir) {
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    const { files, dirs } = snapshot(dir);
    for (const file of files) removeOne(file, false);
    for (const child of dirs) removeOne(child, true);
    let left = snapshot(dir);
    if (left.files.length === 0 && left.dirs.length === 0) return true;
    for (const file of left.files) healGhost(file);
    left = snapshot(dir);
    if (left.files.length === 0 && left.dirs.length === 0) return true;
    findDelete(dir);
    left = snapshot(dir);
    if (left.files.length === 0 && left.dirs.length === 0) return true;
    console.warn(`Dist cleanup attempt ${attempt} left ${left.files.length} files and ${left.dirs.length} folders.`);
    sleep(400 * attempt);
  }
  return snapshot(dir).files.length === 0 && snapshot(dir).dirs.length === 0;
}

function removeTree(dir) {
  if (!fs.existsSync(dir)) return;
  if (!emptyTree(dir)) {
    const left = snapshot(dir);
    console.warn(`Could not empty ${dir}. Remaining: ${left.files.slice(0, 8).join(", ") || "(folders only)"}`);
    return;
  }
  try {
    fs.rmdirSync(dir);
    console.log(`Removed ${dir}.`);
  } catch (error) {
    console.warn(`Left an empty ${dir} in place: ${error.message}`);
  }
}

const aside = `/home/site/wwwroot/dist-retired-${Date.now()}`;
try {
  fs.renameSync(target, aside);
  console.log(`Moved the previous Azure dist folder to ${aside}.`);
  removeTree(aside);
} catch (error) {
  console.warn(`Could not move ${target} aside: ${error.message}`);
  removeTree(target);
}
