# Let agents see images

**Set `vision: true` on the agent's entry in `.github/atomaton/models.yaml`**, on a model that accepts image input:

```yaml
vision: true
```

With `vision` off (the default when the field is absent), a tool that returns a picture delivers text instead, saying the image was withheld and naming this setting. Nothing is lost silently.

Set it only on a model that can read images. On one that cannot, the provider returns an error and the run is lost. Check the model's input modalities with your provider before turning it on.

Which shipped agents have it: all six agents (`atomaton`, `engineer`, `reviewer`, `architect`, `auditor`, `designer`) set `vision: true`; the four delegates set `true` too ([agents.md](../reference/agents.md)).

## Chat Completions or Responses

A tool result that is an image reaches a Chat Completions provider by being moved into a following message; the Responses API takes it directly. If an agent receives pictures often, prefer `api: responses` on its row in `models.yaml`. If it never does, the two behave alike. See [Providers and credentials](../setup/providers.md#chat-completions-or-responses).

A model that does not answer on `/responses` fails a Responses provider with an error that reads as a malformed request. If that happens, remove `api: responses` from the row ([change-model-or-provider.md](change-model-or-provider.md)).

## Getting a screenshot to an agent

The `attachments` server's `fetch_attachment` saves a file attached to an issue under `/tmp`, so a screenshot a person drags into a comment is reachable. The `files` server's `read` returns a file that holds an image as an image for an agent whose `vision` is on. Both are in [tools.md](../reference/tools.md).

## Fonts for the pictures an agent makes

A runner without a font for a language draws its text as empty boxes. So the agent run installs fixed versions of Noto before the agent starts. There is nothing to configure.

| Installed (Regular and Bold) | Writing systems |
| --- | --- |
| Noto Sans CJK | Japanese, Simplified and Traditional Chinese, Korean |
| Noto Sans Arabic, Hebrew, Thai | Arabic, Hebrew, Thai |
| Noto Sans Devanagari, Bengali, Tamil, Telugu | Devanagari (Hindi), Bengali, Tamil, Telugu |

Cyrillic and Greek are drawn by the DejaVu fonts already on the runner. The files, their sources and their sha256 are listed in `src/domain/machinery/agent-fonts.ts` in Atomaton's repository.

- **Which jobs.** Only the agent's job (`atomaton-runner`). Checks and deployments do not get these fonts.
- **When something fails.** The files are cached between runs. If they cannot be restored or downloaded, the run goes on, and the agent is told which writing systems it cannot draw and not to deliver images containing them.
- **Image comparison tests.** A baseline image an agent took can differ from the one a check takes, because the check's runner has other fonts. Take the baselines in the same job that compares them, or install the same fonts there.
- **Chinese.** Set `lang` (`zh-CN`, `zh-TW`) on the text. Without it, Chinese text can be drawn with Japanese glyph shapes.
- **resvg.** Name the Noto family in `font-family`; without it the weight of the fallback text may not be the one asked for. Devanagari, Bengali, Tamil and Telugu come out with misplaced vowel signs in resvg even then (measured with `@resvg/resvg-js` 2.6.2): render those with a browser.
