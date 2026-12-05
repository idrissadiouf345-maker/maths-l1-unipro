// Script de construction du bundle autonome (compatible file:// et http://)
import fs from 'fs';
import path from 'path';

const projectDir = process.cwd();

const files = [
  'js/data/chapter1.js',
  'js/data/chapter2.js',
  'js/data/chapter3.js',
  'js/data/chapter4.js',
  'js/data/chapter5.js',
  'js/data/glossary.js',
  'js/data/quizzes.js',
  'js/data/beginner.js',
  'js/data/simple.js',
  'js/data/examples.js',
  'js/data/scratch.js',
  'js/data/rigor.js',
  'js/components/progressTracker.js',
  'js/components/sagittalDiagram.js',
  'js/components/quadraticExplorer.js',
  'js/components/matrixCalculator.js',
  'js/components/courseViewer.js',
  'js/components/quizEngine.js',
  'js/app.js'
];

let bundleContent = '/* Bundle autonome Maths L1 Génie Informatique */\n(function() {\n';

for (const relPath of files) {
  const fullPath = path.join(projectDir, relPath);
  let code = fs.readFileSync(fullPath, 'utf8');

  // Supprimer les imports
  code = code.replace(/import\s+[\s\S]*?from\s+['"][^'"]+['"];?/g, '');

  // Remplacer "export const name =" par "const name ="
  code = code.replace(/export\s+const\s+/g, 'const ');

  // Remplacer "export class Name" par "class Name"
  code = code.replace(/export\s+class\s+/g, 'class ');

  // Remplacer "export default"
  code = code.replace(/export\s+default\s+/g, '');

  bundleContent += `\n// --- ${relPath} ---\n` + code + '\n';
}

bundleContent += '\n})();\n';

fs.writeFileSync(path.join(projectDir, 'js/bundle.js'), bundleContent);
console.log('Bundle généré avec succès dans js/bundle.js (' + bundleContent.length + ' octets)');
