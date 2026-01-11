const fs = require('fs');

// Read catalog.ts file
let content = fs.readFileSync('/tmp/cc-agent/57506102/project/src/data/catalog.ts', 'utf8');

// Function to extract headers from model specs
function extractHeaders(specs) {
  const headers = { lt: [], en: [], ru: [] };
  specs.forEach(spec => {
    headers.lt.push(spec.label);
    headers.en.push(spec.labelEn || spec.label);
    headers.ru.push(spec.labelRu || spec.label);
  });
  return headers;
}

// Function to extract row from model specs
function extractRow(specs) {
  return specs.map(spec => spec.value);
}

// Find all products with models
const modelPattern = /models: \[([\s\S]*?)\],\s*specs: \[/g;
let match;
const updates = [];

while ((match = modelPattern.exec(content)) !== null) {
  const modelsText = match[1];
  const startIndex = match.index;

  // Parse models to extract specs
  const modelMatches = [...modelsText.matchAll(/\{ model: '([^']+)', specs: \[([\s\S]*?)\] \}/g)];

  if (modelMatches.length > 0) {
    const firstModel = modelMatches[0];
    const specsText = firstModel[2];

    // Extract spec items
    const specItems = [...specsText.matchAll(/\{ label: '([^']+)', labelEn: '([^']+)', labelRu: '([^']+)', value: '([^']+)' \}/g)];

    if (specItems.length > 0) {
      // Build headers
      const headers = {
        lt: specItems.map(s => s[1]),
        en: specItems.map(s => s[2]),
        ru: specItems.map(s => s[3])
      };

      // Build rows from all models
      const rows = modelMatches.map(m => {
        const modelSpecsText = m[2];
        const modelSpecItems = [...modelSpecsText.matchAll(/value: '([^']+)'/g)];
        return modelSpecItems.map(v => v[1]);
      });

      // Create specsTable code
      const specsTable = `specsTable: {
          headers: {
            lt: [${headers.lt.map(h => `'${h}'`).join(', ')}],
            en: [${headers.en.map(h => `'${h}'`).join(', ')}],
            ru: [${headers.ru.map(h => `'${h}'`).join(', ')}]
          },
          rows: [
${rows.map(row => `            [${row.map(v => `'${v}'`).join(', ')}]`).join(',\n')}
          ]
        },
        `;

      updates.push({
        index: match.index + match[0].length - 7, // Before "],\n    specs: ["
        specsTable: specsTable
      });
    }
  }
}

// Apply updates from end to beginning to maintain correct indices
updates.reverse().forEach(update => {
  const before = content.substring(0, update.index);
  const after = content.substring(update.index);
  content = before + update.specsTable + after;
});

// Write updated content
fs.writeFileSync('/tmp/cc-agent/57506102/project/src/data/catalog.ts', content, 'utf8');

console.log(`Added specsTable to ${updates.length} products`);
