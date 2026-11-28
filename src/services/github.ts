import type { GitHubUser, Repo } from '../types'

const GITHUB_USERNAME = 'jaganahemanthkumar856-netizen'
const GITHUB_API = 'https://api.github.com'

const HEADERS = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'dev-portfolio',
}

export class RateLimitError extends Error {
  constructor(public resetAt: number) {
    super('GitHub API rate limit exceeded')
    this.name = 'RateLimitError'
  }
}

async function handleResponse(res: Response): Promise<Response> {
  if (res.status === 403 && res.headers.get('X-RateLimit-Remaining') === '0') {
    const resetAt = Number(res.headers.get('X-RateLimit-Reset')) || 0
    throw new RateLimitError(resetAt * 1000)
  }
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`)
  }
  return res
}

export async function fetchGitHubUser(): Promise<GitHubUser | null> {
  try {
    const res = await fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}`, { headers: HEADERS })
    await handleResponse(res)
    return res.json()
  } catch (err) {
    console.error('Failed to fetch GitHub user', err)
    return null
  }
}

export async function fetchUserRepos(): Promise<Repo[] | null> {
  try {
    const res = await fetch(
      `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`,
      { headers: HEADERS }
    )
    await handleResponse(res)
    return res.json()
  } catch (err) {
    console.error('Failed to fetch repos', err)
    return null
  }
}