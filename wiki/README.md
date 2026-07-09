# GitHub Wiki Sources

These Markdown files are the source of truth for the EtherBranch GitHub Wiki. GitHub stores wikis in a
separate `.wiki.git` repository; publish these pages by syncing this folder to it:

```bash
git clone https://github.com/oldwestsolutions/EtherBranch.wiki.git
cp wiki/*.md EtherBranch.wiki/
cd EtherBranch.wiki && git add -A && git commit -m "Sync wiki" && git push
```

`Home.md` is the wiki landing page. Page links use GitHub Wiki's `[Title](Page-Name)` convention.
