/**
 * GitHub Utilities - Hilfsfunktionen für GitHub API Zugriff
 * Demonstriert den Zugriff auf GitHub via OpenCode MCP
 */

export class GitHubUtils {
  constructor(token = process.env.GITHUB_TOKEN) {
    this.token = token;
    this.owner = process.env.GITHUB_OWNER || 'demo-owner';
    this.repo = process.env.GITHUB_REPO || 'demo-repo';
  }

  /**
   * Gibt GitHub API Headers zurück
   */
  getHeaders() {
    return {
      'Authorization': `token ${this.token}`,
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'github-mcp-demo'
    };
  }

  /**
   * Macht einen API-Request zu GitHub
   */
  async request(endpoint, method = 'GET', body = null) {
    const url = `https://api.github.com${endpoint}`;
    const options = {
      method,
      headers: this.getHeaders()
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`GitHub API Error: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Request failed for ${endpoint}:`, error.message);
      throw error;
    }
  }

  /**
   * Listet alle Issues eines Repositories auf
   */
  async listIssues(state = 'open') {
    console.log(`📋 Lade Issues (${state}) von ${this.owner}/${this.repo}...`);
    return this.request(`/repos/${this.owner}/${this.repo}/issues?state=${state}`);
  }

  /**
   * Erstellt ein neues Issue
   */
  async createIssue(title, body, labels = []) {
    console.log(`✍️  Erstelle neues Issue: "${title}"`);
    return this.request(`/repos/${this.owner}/${this.repo}/issues`, 'POST', {
      title,
      body,
      labels
    });
  }

  /**
   * Ruft Repository-Informationen ab
   */
  async getRepoInfo() {
    console.log(`ℹ️  Lade Repository-Informationen...`);
    return this.request(`/repos/${this.owner}/${this.repo}`);
  }

  /**
   * Listet alle Branches auf
   */
  async listBranches() {
    console.log(`🌿 Lade Branches...`);
    return this.request(`/repos/${this.owner}/${this.repo}/branches`);
  }

  /**
   * Gibt Repository-Statistiken zurück
   */
  async getStats() {
    console.log(`📊 Lade Repository-Statistiken...`);
    const repo = await this.getRepoInfo();
    return {
      name: repo.name,
      description: repo.description,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      watchers: repo.watchers_count,
      language: repo.language,
      url: repo.html_url,
      createdAt: repo.created_at,
      updatedAt: repo.updated_at
    };
  }

  /**
   * Listet Pull Requests auf
   */
  async listPullRequests(state = 'open') {
    console.log(`🔀 Lade Pull Requests (${state})...`);
    return this.request(`/repos/${this.owner}/${this.repo}/pulls?state=${state}`);
  }

  /**
   * Gibt Workflow-Informationen zurück
   */
  async listWorkflows() {
    console.log(`⚙️  Lade Workflows...`);
    return this.request(`/repos/${this.owner}/${this.repo}/actions/workflows`);
  }

  /**
   * Ruft Commits ab
   */
  async getCommits(limit = 10) {
    console.log(`📜 Lade letzte ${limit} Commits...`);
    return this.request(`/repos/${this.owner}/${this.repo}/commits?per_page=${limit}`);
  }
}

export default GitHubUtils;
