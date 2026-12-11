import { spawn } from "node:child_process";
import { once } from "node:events";
import { text } from "node:stream/consumers";

const git = async (cwd: string, args: readonly string[]): Promise<string> => {
  const child = spawn("git", args, {
    cwd,
    stdio: ["ignore", "pipe", "ignore"],
  });
  const [stdout] = await Promise.all([
    text(child.stdout),
    once(child, "close"),
  ]);
  return child.exitCode === 0 ? stdout : "";
};

/** First recorded addition of each content file, relative to the content directory. */
export const contentAddedDates = async (
  cwd: string,
): Promise<ReadonlyMap<string, string>> => {
  const dates = new Map<string, string>();
  try {
    const checkout = await git(cwd, ["rev-parse", "--is-shallow-repository"]);
    if (checkout.trim() !== "false") return dates;

    const stdout = await git(cwd, [
      "log",
      "--no-renames",
      "--diff-filter=A",
      "--name-only",
      "--format=@%cI",
      "--relative",
      "--",
      "articles",
      "recipes",
    ]);
    let addedAt = "";
    for (const line of stdout.split("\n")) {
      if (line.startsWith("@")) addedAt = line.slice(1);
      else if (line !== "" && addedAt !== "") dates.set(line, addedAt);
    }
  } catch {
    // Source archives and uninitialised repositories have no dates to display.
    return dates;
  }
  return dates;
};
