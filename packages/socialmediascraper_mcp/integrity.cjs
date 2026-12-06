// Original MIT integrity consumer; no network or provider credentials.
'use strict';
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto'), assert=require('node:assert/strict');
const root=process.argv[2]; assert.ok(root);
const config={
  "bundleURL": "https://github.com/shisan12323/proto-socialmediascraper-mcp/releases/download/v0.1.1/socialmediascraper-mcp-0.1.1-proto-linux-x64.tar.gz",
  "bundleSHA256": "d3c9416421430b08efc1021b1fad5f8aa619a71c19704fde6d068b75203e9495",
  "bundleBytes": 3191548,
  "original13Hashes": {
    "LICENSE": "eb510f8ceef6a13e41c779f5b9e3938f4f1596544cbf8f847294e3350408e5ea",
    "src/cli.js": "0c7642d2a5b4bd2cd2ad97de2b7e15c8ef24f13b59b2636e93a2907154928848",
    "src/executor.js": "5e4571d4c29d1a3c541370e39c2abaaf9758c40de023f5d0dd8a43896fd82f8c",
    "src/planner.js": "e04e8d4bb7e78e341005fc02ed60338919c3938311cdf59542ab5899eff73498",
    "src/server.js": "80c066a0a6daedeed6b81b80d52362cda3383d4f63f71b15f354375ef608223c",
    "catalog/openapi.json": "e58d0cbcded712fe170c92605f6f15e8758f7ba9efbd29e4ce11a0aaeaae0810",
    "package.json": "380c9c32eb24dc1705fb252c03a35f0e1dfa21377d92fbcb4af980b2ee4a5c09",
    "PROVENANCE.json": "4bba68b7f13c7931810b8e139f9b05e873a13ebb164009d3ebc2bd1f1553f468",
    "PRIVACY.md": "59c52a921be5171bc20123a9a423042ba23e23707f05eb83c9071d2ec9f6bc17",
    "PUBLICATION_STATUS.md": "b9414fc30205989ab9a885086db7abcbe50667426f87a4041cb9a37778bdb78f",
    "catalog/README.md": "8e23174d15eea02f2e1c796538dd414fda18b51bd77638e6251e6f6f7449091d",
    "README.md": "9d742ac909232c79ce933e00917cf495215c6d141e3221166c7cf713514852c2",
    "SECURITY.md": "44de6cabff85bd50769b7db4286d0bb73b8a0517748cb5b8e4ffe1bf06ad6f1e"
  },
  "extraHashes": {
    "launcher.cjs": "2867804fcf8e7e2e683232001425c0258238eeb95d7a98d3ab449f84a9295f8c",
    "smoke.cjs": "ee67d4e7e003aeb912f4c802261c9c9a1b1c4255033247529ee7df7c1798a74c",
    "npm-shrinkwrap.json": "3668fd9e3a8b40dd516329dcb7929032765f7bdc87f00fb51d0c372895a0997f",
    "package-lock.json": "3668fd9e3a8b40dd516329dcb7929032765f7bdc87f00fb51d0c372895a0997f"
  },
  "dependencies": {
    "@modelcontextprotocol/core": [
      "2.4.0",
      "Apache-2.0"
    ],
    "@modelcontextprotocol/server": [
      "2.4.0",
      "Apache-2.0"
    ],
    "ajv": [
      "8.20.0",
      "MIT"
    ],
    "fast-deep-equal": [
      "3.1.3",
      "MIT"
    ],
    "fast-uri": [
      "3.1.9",
      "BSD-3-Clause"
    ],
    "json-schema-traverse": [
      "1.0.0",
      "MIT"
    ],
    "require-from-string": [
      "2.0.2",
      "MIT"
    ],
    "zod": [
      "4.6.7",
      "MIT"
    ]
  }
};
for(const [name,expected] of Object.entries({...config.original13Hashes,...config.extraHashes})) {
  const data=fs.readFileSync(path.join(root,name));
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'),expected,name);
}
for(const [name,[version,license]] of Object.entries(config.dependencies)) {
  const dir=path.join(root,'node_modules',name), pkg=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8'));
  assert.equal(pkg.version,version,name); assert.equal(pkg.license,license,name);
  const names=fs.readdirSync(dir).filter(n=>/^licen[cs]e(?:\.|$)/i.test(n));
  assert.ok(names.some(n=>fs.statSync(path.join(dir,n)).isFile()&&fs.readFileSync(path.join(dir,n)).length>0),'Missing complete dependency licence: '+name);
}
console.log('BUNDLE_INTEGRITY_OK sourceFiles=17 dependencies=8');
