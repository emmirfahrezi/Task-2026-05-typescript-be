const fs = require('fs');
const path = require('path');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Skip db models and migrations for now to avoid breaking sequelize-cli compatibility
  if (filePath.includes('src\\db\\')) {
    // Just fix basic require to import might break sequelize if we don't have types.
    // For now we'll just leave db files alone or minimally patch them.
    return;
  }

  // Replace `const X = require('Y');` with `import X from 'Y';`
  content = content.replace(/const\s+([a-zA-Z0-9_]+)\s*=\s*require\((['"])(.*?)\2\);/g, 'import $1 from \'$3\';');
  
  // Replace `module.exports = X;` with `export default X;`
  content = content.replace(/module\.exports\s*=\s*([a-zA-Z0-9_]+);/g, 'export default $1;');

  // Add types for req, res, next
  content = content.replace(/\(req, res\)/g, '(req: any, res: any)');
  content = content.replace(/\(req, res, next\)/g, '(req: any, res: any, next: any)');

  fs.writeFileSync(filePath, content);
  console.log(`Processed ${filePath}`);
}

function walk(dir) {
  fs.readdirSync(dir).forEach(f => {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      walk(p);
    } else if (p.endsWith('.ts')) {
      processFile(p);
    }
  });
}

walk('src');
