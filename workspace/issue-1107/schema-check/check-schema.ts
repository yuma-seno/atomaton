import { zodToJsonSchema } from "zod-to-json-schema";
import { CREATE_PR_SCHEMA } from "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/lib/github/plumbing.ts";
const s = zodToJsonSchema(CREATE_PR_SCHEMA, { target: "jsonSchema7", $refStrategy: "none" }) as any;
console.log(JSON.stringify({ required: s.required, props: Object.keys(s.properties), reviewer: s.properties.reviewer }, null, 2));
