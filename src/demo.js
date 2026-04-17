#!/usr/bin/env node

/**
 * GitHub MCP Demo - Detaillierte Beispiele
 * 
 * Zeigt praktische Anwendungsfälle der GitHub MCP Integration
 */

import { MCPHandler } from './mcp-handler.js';
import { GitHubUtils } from './github-utils.js';

async function demoMCPOperations() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║         GitHub MCP - Detaillierte Demo                    ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  const mcpHandler = new MCPHandler();

  // Demo 1: Read Operations
  console.log('📖 DEMO 1: Read Operations\n');
  console.log('─────────────────────────────────────────────────────────────\n');

  const readOps = ['issue:list', 'issue:view', 'pr:list', 'repo:info', 'commits:list'];
  
  for (const opId of readOps) {
    try {
      const result = await mcpHandler.executeOperation(opId);
      console.log(`✅ ${opId} erfolgreich`);
      console.log(`   Command: ${result.command}\n`);
    } catch (error) {
      console.error(`❌ ${opId} fehlgeschlagen: ${error.message}\n`);
    }
  }

  // Demo 2: Write Operations
  console.log('\n📝 DEMO 2: Write Operations\n');
  console.log('─────────────────────────────────────────────────────────────\n');

  const writeOps = [
    { id: 'issue:create', title: 'Demo Issue', description: 'Dies ist ein Test Issue' },
    { id: 'issue:comment', number: 1, text: 'Dies ist ein Kommentar' },
    { id: 'pr:create', title: 'Demo PR', description: 'Dies ist ein Test PR' }
  ];

  for (const op of writeOps) {
    try {
      const result = await mcpHandler.executeOperation(op.id, op);
      console.log(`✅ ${op.id} erfolgreich`);
      console.log(`   Command: ${result.command}\n`);
    } catch (error) {
      console.error(`❌ ${op.id} fehlgeschlagen: ${error.message}\n`);
    }
  }

  // Demo 3: Management Operations
  console.log('\n⚙️  DEMO 3: Management Operations\n');
  console.log('─────────────────────────────────────────────────────────────\n');

  const mgmtOps = ['branch:create', 'branch:delete'];

  for (const opId of mgmtOps) {
    try {
      const result = await mcpHandler.executeOperation(opId);
      console.log(`✅ ${opId} erfolgreich`);
      console.log(`   Command: ${result.command}\n`);
    } catch (error) {
      console.error(`❌ ${opId} fehlgeschlagen: ${error.message}\n`);
    }
  }

  // Demo 4: Best Practices
  console.log('\n💡 DEMO 4: Best Practices\n');
  console.log('─────────────────────────────────────────────────────────────\n');

  const bestPractices = [
    {
      title: '1. Immer Error Handling verwenden',
      code: `try {
  const result = await mcpHandler.executeOperation('issue:list');
} catch (error) {
  console.error('Operation failed:', error.message);
}`
    },
    {
      title: '2. Operationen mit Parametern nutzen',
      code: `const params = {
  state: 'open',
  labels: ['bug', 'critical']
};
await mcpHandler.executeOperation('issue:list', params);`
    },
    {
      title: '3. Umgebungsvariablen für Sicherheit',
      code: `export GITHUB_TOKEN=ghp_xxxxx
export GITHUB_OWNER=username
export GITHUB_REPO=repo-name

const utils = new GitHubUtils();`
    },
    {
      title: '4. Batching für Performance',
      code: `const operations = [
  'issue:list',
  'pr:list',
  'repo:info'
];

for (const op of operations) {
  await mcpHandler.executeOperation(op);
}`
    }
  ];

  for (const practice of bestPractices) {
    console.log(`${practice.title}\n`);
    console.log('```javascript');
    console.log(practice.code);
    console.log('```\n');
  }
}

async function demoGitHubUtils() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║      GitHub Utils - Direkte API Integration              ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  if (!process.env.GITHUB_TOKEN) {
    console.log('⚠️  Kein GITHUB_TOKEN gesetzt.');
    console.log('   Für diese Demo bitte ausführen:');
    console.log('   export GITHUB_TOKEN=ghp_xxxxx\n');
    return;
  }

  const utils = new GitHubUtils();

  try {
    console.log('📊 Rufe Repository-Informationen ab...\n');
    const stats = await utils.getStats();
    
    console.log('Repository Daten:');
    console.log(JSON.stringify(stats, null, 2));
    console.log();

    console.log('Weitere verfügbare Operationen:');
    console.log('• utils.listIssues()');
    console.log('• utils.listPullRequests()');
    console.log('• utils.listBranches()');
    console.log('• utils.getCommits()');
    console.log('• utils.createIssue(title, body, labels)');
    
  } catch (error) {
    console.error('❌ GitHub API Error:', error.message);
  }
}

async function main() {
  // Führe beide Demos aus
  await demoMCPOperations();
  await demoGitHubUtils();

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('✅ Demo abgeschlossen!');
  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(error => {
  console.error('❌ Demo fehlgeschlagen:', error.message);
  process.exit(1);
});
