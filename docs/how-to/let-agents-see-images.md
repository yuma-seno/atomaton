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
