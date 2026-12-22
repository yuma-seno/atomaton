p='docs/reference/config.md'
s=open(p).read()
a=s.index('## `release`\n'); b=s.index('## `api_quota`',a)
s=s[:a]+s[b:]
open(p,'w').write(s)
p='src/domain/delivery/deliverable-integrity.test.ts'
s=open(p).read()
a=s.index('describe("release.bump"'); b=s.index('describe("a sound deliverable"')
s=s[:a]+s[b:]
open(p,'w').write(s)
p='.github/atomaton/scripts/bump-version.sh'
s=open(p).read()
a=s.index("# Declared as `release.bump.command`"); b=s.index("# A prerelease suffix")
s=s[:a]+"""# It changes that one line and prints nothing the caller relies on: tag-release.sh reads
# the merged file.
#
"""+s[b:]
open(p,'w').write(s)
