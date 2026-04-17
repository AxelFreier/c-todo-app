#!/usr/bin/env node

/**
 * GitHub MCP Demo - Haupteinstiegspunkt
 * 
 * Dieses Programm demonstriert:
 * 1. Wie man GitHub MCP in OpenCode nutzt
 * 2. Verschiedene GitHub-Operationen
 * 3. Best Practices für MCP-Integration
 */

import { MCPHandler } from './mcp-handler.js';
import { GitHubUtils } from './github-utils.js';

async function main() {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║        GitHub MCP Demo - OpenCode Integration             ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  // 1. Zeige MCP Capabilities
  console.log('📋 Initialisiere MCP Handler...\n');
  const mcpHandler = new MCPHandler();
  const capabilities = mcpHandler.getCapabilities();
  
  console.log('✅ MCP Capabilities:');
  console.log(JSON.stringify(capabilities, null, 2));
  console.log();

  // 2. Zeige verfügbare Operationen
  console.log('📋 Verfügbare MCP-Operationen:\n');
  const operations = mcpHandler.getAvailableOperations();
  operations.slice(0, 5).forEach(op => {
    console.log(`  • ${op.id}`);
    console.log(`    ${op.description}`);
  });
  console.log(`  ... und ${operations.length - 5} weitere\n`);

  // 3. Führe Beispiel-Operationen durch
  console.log('🚀 Führe Beispiel-Operationen durch:\n');
  
  const exampleOps = [
    { id: 'issue:list', params: {} },
    { id: 'pr:list', params: {} },
    { id: 'repo:info', params: {} }
  ];

  for (const op of exampleOps) {
    try {
      const result = await mcpHandler.executeOperation(op.id, op.params);
      console.log(`   ✓ Status: ${result.status}`);
    } catch (error) {
      console.error(`   ✗ Fehler: ${error.message}`);
    }
  }

  console.log('\n');

  // 4. Zeige GitHub Utils (wenn Token gesetzt)
  if (process.env.GITHUB_TOKEN) {
    console.log('🔑 GitHub Token erkannt - Starte GitHub Utils Demo\n');
    const utils = new GitHubUtils();
    
    try {
      const stats = await utils.getStats();
      console.log('📊 Repository Statistiken:');
      console.log(JSON.stringify(stats, null, 2));
    } catch (error) {
      console.log('⚠️  GitHub API benötigt valide Credentials');
      console.log('   Setzen Sie GITHUB_TOKEN, GITHUB_OWNER und GITHUB_REPO');
    }
  } else {
    console.log('⚠️  Kein GITHUB_TOKEN gesetzt');
    console.log('   Um vollständige GitHub Integration zu testen, setzen Sie:');
    console.log('   export GITHUB_TOKEN=ghp_xxxxx');
    console.log('   export GITHUB_OWNER=your-username');
    console.log('   export GITHUB_REPO=your-repo\n');
  }

  // 5. Anleitung
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📖 Nächste Schritte:\n');
  console.log('1. Demo starten:     npm run demo');
  console.log('2. Tests ausführen:  npm test');
  console.log('3. GitHub verbinden: export GITHUB_TOKEN=ghp_xxxxx');
  console.log('4. Weitere Infos:    npm run start -- --help');
  console.log('═══════════════════════════════════════════════════════════\n');
}

// Führe main aus
main().catch(error => {
  console.error('❌ Fehler:', error.message);
  process.exit(1);
});
