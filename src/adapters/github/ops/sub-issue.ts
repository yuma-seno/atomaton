/**
 * ops/sub-issue.ts — the sub-issue link component: putting an issue under another, and
 * taking it out. The arguments are GraphQL node ids. One attempt each, and each throws
 * when GitHub refuses.
 */
import { ghGraphql } from "../gh.ts";

/** Link `sub` under `parent`. `replaceParent` also takes it out from under any other issue. */
export function addSubIssue(parent: string, sub: string, options: { replaceParent: boolean }): void {
  ghGraphql(
    `mutation($parent:ID!,$sub:ID!){addSubIssue(input:{issueId:$parent,subIssueId:$sub,replaceParent:${options.replaceParent}}){issue{number}}}`,
    { parent, sub },
  );
}

/** Take `sub` out from under `parent`. */
export function removeSubIssue(parent: string, sub: string): void {
  ghGraphql("mutation($parent:ID!,$sub:ID!){removeSubIssue(input:{issueId:$parent,subIssueId:$sub}){issue{number}}}", {
    parent,
    sub,
  });
}
