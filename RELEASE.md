# How to cut a new release

1. Update `package.json` with the version number.
2. Build the release

```bash
yarn release
```

3. Update the changelog, following the conventions of CHANGELOG.md
4. Submit a PR
5. Merge once the PR's tests pass
6. Publish to npm

```bash
npm publish --tag latest --access public
```

7. [Create a release](https://github.com/fboucher/parser/releases), linking to this release's entry in the changelog.
