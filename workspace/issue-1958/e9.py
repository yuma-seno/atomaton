import re
p='validate-pull-request.test.ts'
s=open(p).read()
def sub(a,b,c=1):
    global s
    assert s.count(a)==c,(a[:60],s.count(a))
    s=s.replace(a,b)
sub('''    branch?: string;
  } = {}): Validation {''','''    branch?: string;
    /** The pull request's body, as its object answers it. */
    body?: string;
  } = {}): Validation {''')
sub('{ match: ["repos/o/r/issues/7"], stdout: "just a body" },','{ match: ["repos/o/r/issues/7"], stdout: JSON.stringify({ state: "open", body: options.body ?? "just a body" }) },')
sub('extraRules: [{ match: ["repos/o/r/issues/7", "--jq", ".body"], stdout: "/reviewer\\n\\nFixes #7\\n" }],','body: "/reviewer\\n\\nFixes #7\\n",')
sub('\n    { match: ["repos/o/r/issues/7", "--jq", ".body"], stdout: MARKED },','')
sub('extraRules: markedRules,\n    });','body: MARKED,\n      extraRules: markedRules,\n    });')
sub('runValidation({ ...redVerdict, extraRules: markedRules });','runValidation({ ...redVerdict, body: MARKED, extraRules: markedRules });')
s,n=re.subn(r'\n          // The body the pull request was opened with[^\n]*\n[^\n]*\n          \{ match: \["repos/o/r/issues/7", "--jq", "\.body"\], stdout: ("[^"]*") \},\n        \],',r'\n        ],\n        // The body `create_pr` wrote, which `readThread` asks the node itself for.\n        body: \1,',s)
assert n==1
open(p,'w').write(s)
