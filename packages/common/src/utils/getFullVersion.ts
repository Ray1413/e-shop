import { promisify } from "node:util";
import child_process from "node:child_process";
const exec = promisify(child_process.exec);

export const getFullVersion = async () => {
  const pkgVersion = process.env.npm_package_version || "0.0.0";
  let fullVersion = pkgVersion;

  try {
    const { stdout, stderr } = await exec("git rev-parse --short HEAD");
    const gitCommitId = stdout.toString().replace(/(\r\n|\n|\r)/gm, ""); // remove line break
    if (stderr) throw new Error(stderr);

    // https://stackoverflow.com/questions/23593052/format-javascript-date-as-yyyy-mm-dd
    (process as any).__date__ = (process as any).__date__ || new Date();
    let date: Date = (process as any).__date__;
    date = new Date(date.getTime() - date.getTimezoneOffset() * 60 * 1000);
    const dateString = date
      .toISOString()
      .split(".")[0]
      .replaceAll("-", "")
      .replaceAll(":", "")
      .replaceAll("T", "");

    fullVersion = [pkgVersion, gitCommitId, dateString]
      .filter((str) => str.length && str.length > 0)
      .join("-");
  } catch (err) {
    console.error(err);
  }

  return fullVersion;
};
