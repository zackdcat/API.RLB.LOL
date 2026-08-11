#!/bin/bash

# This file makes it easier to commit to github.
git remote add origin https://github.com/zackdcat/api.rlb.lol.git
current_version=$(node -p "require('./package.json').version")
echo "Current version: v$current_version"

read -p "New version: v" version
version="${version#v}"

npm version "$version" --no-git-tag-version --force
node scripts/sync-version.js "$version"

read -p "Commit: " commit
git add .
git commit -m "$commit"
git tag "v$version"
git push --follow-tags

echo "Shipped v$version"

pm2 restart rlb.lol