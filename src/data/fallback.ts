import type { GitHubUser, Repo } from '../types'

export const FALLBACK_USER: GitHubUser = {
  login: 'jaganahemanthkumar856-netizen',
  name: 'Hemanth Kumar Jagana',
  bio: 'AI | Machine Learning | Deep Learning | Python Developer | Software Engineer | Open Source | TensorFlow | PyTorch | SQL | Data Science',
  avatar_url: 'https://github.com/identicons/jaganahemanthkumar856-netizen.png',
  location: 'India',
  html_url: 'https://github.com/jaganahemanthkumar856-netizen',
  public_repos: 6,
  followers: 0,
  following: 0,
  created_at: '2024-01-01T00:00:00Z',
}

export const FALLBACK_REPOS: Repo[] = [
  {
    id: 1,
    name: 'SMART_ATM_CHEQUE_DEPOSITMACHINE',
    full_name: 'jaganahemanthkumar856-netizen/SMART_ATM_CHEQUE_DEPOSITMACHINE',
    html_url: 'https://github.com/jaganahemanthkumar856-netizen/SMART_ATM_CHEQUE_DEPOSITMACHINE',
    description:
      'A Smart ATM Cheque Deposit Machine allows users to deposit cheques 24/7 without visiting a teller. Uses OCR to read MICR codes and amounts, scans cheques, prints receipts, and instantly updates the account.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2024-01-01T00:00:00Z',
    topics: ['python', 'ocr', 'machine-learning', 'banking'],
  },
  {
    id: 2,
    name: 'face_attendance_project',
    full_name: 'jaganahemanthkumar856-netizen/face_attendance_project',
    html_url: 'https://github.com/jaganahemanthkumar856-netizen/face_attendance_project',
    description:
      'Face-recognition based attendance system that captures faces, trains a recognition model, and logs attendance automatically using computer vision.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2024-01-01T00:00:00Z',
    topics: ['python', 'opencv', 'face-recognition', 'computer-vision'],
  },
  {
    id: 3,
    name: 'Practicedailyquestions',
    full_name: 'jaganahemanthkumar856-netizen/Practicedailyquestions',
    html_url: 'https://github.com/jaganahemanthkumar856-netizen/Practicedailyquestions',
    description:
      'Daily coding practice problems, algorithm challenges, and consistent skill-building solutions in Java.',
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2024-01-01T00:00:00Z',
    topics: ['java', 'algorithms', 'problem-solving'],
  },
]