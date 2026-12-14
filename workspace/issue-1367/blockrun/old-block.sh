# A branch: the extract below replaces every path the release ships, and some are yours.
git switch -c take-release

# The release this tree is on, read from the commit: the extract replaces the manifest.
base=$(git show HEAD:.github/atomaton-release.json | jq -r .version)
gh release download v0.1.115 -R yuma-seno/atomaton -p atomaton-delivery.zip
unzip -o atomaton-delivery.zip   # the archive holds .github/, so run this at the repository root
git add -A
gh release download "$base" -R yuma-seno/atomaton -p atomaton-delivery.zip -O atomaton-base.zip
d=$(mktemp -d) && unzip -q atomaton-base.zip -d "$d"

# Every path this tree had written itself: it differs from the release it came from.
jq -r '.files[]' .github/atomaton-release.json | while IFS= read -r p; do
  if ! git show "HEAD:$p" > /dev/null 2>&1; then echo "deleted here: $p"
  elif [ -f "$d/$p" ] && ! git show "HEAD:$p" | cmp -s - "$d/$p"; then echo "changed here: $p"
  fi
done

# Your copy of each is still in the commit: git show HEAD:<path>, or git checkout HEAD -- <path>
rm -rf "$d" atomaton-base.zip atomaton-delivery.zip
