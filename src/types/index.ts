export type Repo = {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  topics: string[]
}

export type GitHubUser = {
  login: string
  name: string | null
  bio: string | null
  avatar_url: string
  location: string | null
  html_url: string
  public_repos: number
  followers: number
  following: number
  created_at: string
}

export type SkillCategory = {
  name: string
  items: string[]
}

export type Project = {
  title: string
  description: string
  tech: string[]
  github: string
  status: string
  featured: boolean
}