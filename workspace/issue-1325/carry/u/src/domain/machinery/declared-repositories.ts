/**
 * declared-repositories.ts — the `repositories:` section of the defaults file.
 *
 * Repositories a run fetches before the agent starts, declared as data so that
 * adding one is a line in a YAML list rather than an edit to a workflow. The fetch
 * is `entrypoints/machinery/clone-declared-repositories.ts`; this module is the rule
 * about what an entry may say, and nothing else.
 *
 * ## Why a reader of its own
 *
 * `shipped-servers.ts` reads the `tools:` section of the same file, and the two must
 * not grow into one another. A tool server decides what process a run starts; this
 * decides what it downloads. Splitting them keeps `toolDefaults()` total over its
 * section — an entry this reader rejects is not a tools-file problem, and the reverse.
 *
 * ## Why it is pure
 *
 * The `resolveRoster` shape (`delegates.ts`): the caller passes `read`, so what an
 * entry may be is testable without a file on disk, and the script that does the
 * cloning is the only place a missing or unreadable file is even possible.
 *
 * ## A problem is not an error
 *
 * Every way an entry can be wrong is reported in `problems` and the rest of the list
 * still runs. That is the same decision the fetch makes — a declared repository is a
 * convenience, and one bad line in the file must not cost a run its turn.
 */

/** One repository to fetch, and the directory it goes in. */
export interface DeclaredRepository {
  /** `owner/name`, the spelling GitHub and `git clone` agree on. */
  readonly repo: string;
  /** One path segment under the clone root: `<root>/<path>`. */
  readonly path: string;
}

export interface RepositoryDeclarations {
  readonly repositories: readonly DeclaredRepository[];
  /** One line per entry that cannot be used, and why. */
  readonly problems: readonly string[];
}

/**
 * A repository slug. Deliberately narrower than GitHub's own rules — these are
 * fetched from `https://github.com/<repo>.git`, so a value carrying a scheme, a
 * space or a second slash is a value that would silently build a different URL.
 */
const SLUG = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/;

/** One directory name. `.` and `..` pass the character class and are refused below. */
const SEGMENT = /^[A-Za-z0-9._-]+$/;

/** The declared repositories, or why an entry could not be read. */
export function declaredRepositories(
  defaultsPath: string,
  read: (path: string) => string,
): RepositoryDeclarations {
  let parsed: unknown;
  try {
    parsed = Bun.YAML.parse(read(defaultsPath));
  } catch (error) {
    return { repositories: [], problems: [`${defaultsPath}: ${(error as Error).message}`] };
  }

  if (parsed === null || parsed === undefined) return { repositories: [], problems: [] };

  if (typeof parsed !== "object" || Array.isArray(parsed)) {
    return { repositories: [], problems: [`${defaultsPath} must be a map of sections.`] };
  }

  // Absent is not a problem: a defaults file that declares no repositories is a
  // coherent one, and this reader takes only what it is about.
  const section = (parsed as { repositories?: unknown }).repositories;
  if (section === undefined || section === null) return { repositories: [], problems: [] };

  if (!Array.isArray(section)) {
    return {
      repositories: [],
      problems: [`${defaultsPath}: \`repositories\` must be a list of \`{ repo, path }\` entries.`],
    };
  }

  const repositories: DeclaredRepository[] = [];
  const problems: string[] = [];
  const taken = new Map<string, number>();

  section.forEach((entry: unknown, index) => {
    const at = `${defaultsPath}: \`repositories[${index}]`;
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      problems.push(`${at}\` must be a \`{ repo, path }\` map.`);
      return;
    }
    const { repo, path } = entry as { repo?: unknown; path?: unknown };

    if (typeof repo !== "string" || !SLUG.test(repo)) {
      problems.push(`${at}.repo\` must be \`owner/name\` as GitHub spells it, not ${JSON.stringify(repo)}.`);
      return;
    }
    if (typeof path !== "string" || !SEGMENT.test(path) || path === "." || path === "..") {
      problems.push(`${at}.path\` must be one directory name, not ${JSON.stringify(path)}.`);
      return;
    }

    const seen = taken.get(path);
    if (seen !== undefined) {
      problems.push(`${at}.path\` is \`${path}\`, which \`repositories[${seen}]\` already uses: two clones cannot share one directory.`);
      return;
    }
    taken.set(path, index);
    repositories.push({ repo, path });
  });

  return { repositories, problems };
}
