# A branch: the extract below replaces every path the release ships, and some are yours.
git switch -c take-release

# The release this tree is on, read from the commit: the extract replaces the manifest.
base=$(git show HEAD:.github/atomaton-release.json | jq -r .version)
gh release download v0.1.115 -R yuma-seno/atomaton -p atomaton-delivery.zip
unzip -o atomaton-delivery.zip   # the archive holds .github/, so run this at the repository root
gh release download "$base" -R yuma-seno/atomaton -p atomaton-delivery.zip -O atomaton-base.zip
d=$(mktemp -d) && unzip -q atomaton-base.zip -d "$d"

# Every path this tree had written itself: it differs from the release it came from.
# The base release first: whether it shipped the path says what the path was, and
# only then does HEAD say what this tree did with it.
jq -r '.files[]' .github/atomaton-release.json | while IFS= read -r p; do
  if [ ! -f "$d/$p" ]; then
    if git show "HEAD:$p" > /dev/null 2>&1; then echo "yours where the release adds one: $p"; fi
  elif ! git show "HEAD:$p" > /dev/null 2>&1; then echo "deleted here: $p"
  elif ! git show "HEAD:$p" | cmp -s - "$d/$p"; then echo "changed here: $p"
  fi
done

# Your copy of each is still in the commit: git show HEAD:<path>, or git checkout HEAD -- <path>
rm -rf "$d" atomaton-base.zip atomaton-delivery.zip
