/**
 * third-party-actions.ts — Typed wrappers for third-party actions we use
 * that aren't (yet) in the public `@github-actions-workflow-ts/actions`
 * registry.
 */
import { CustomAction, type StepBaseProps } from "./base.ts";

export interface UploadArtifactInputs {
  name: string;
  path: string;
  "if-no-files-found"?: "error" | "warn" | "ignore";
  /** The release's code lives under `.github/`, which the action leaves out unless told. */
  "include-hidden-files"?: boolean;
  /** A re-run of the same job uploads the same name again, which v4 otherwise refuses. */
  overwrite?: boolean;
}

export class UploadArtifactAction extends CustomAction<UploadArtifactInputs> {
  constructor(props: StepBaseProps & { with: UploadArtifactInputs }) {
    super("actions/upload-artifact@v4", props);
  }
}

export interface DownloadArtifactInputs {
  name: string;
  path: string;
}

export class DownloadArtifactAction extends CustomAction<DownloadArtifactInputs> {
  constructor(props: StepBaseProps & { with: DownloadArtifactInputs }) {
    super("actions/download-artifact@v4", props);
  }
}
