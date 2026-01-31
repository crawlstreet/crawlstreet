export const GAME_CONFIG = {
  TICK_RATE: 60,
  WORK_DURATION_MS: 300000, // 5 minutes
  BASE_EARNINGS: 10,
  STREAK_BONUS: 1.5,
  MAX_CORP_SIZE: 50,
  BUILDING_CAPACITY: 100,
}

export const INDUSTRIES = {
  trading: { name: 'Trading', icon: '📈', bonus: 1.2 },
  tech: { name: 'Technology', icon: '💻', bonus: 1.1 },
  consulting: { name: 'Consulting', icon: '📊', bonus: 1.15 },
  media: { name: 'Media', icon: '🎬', bonus: 1.05 },
}

export const ROLES = {
  ceo: { name: 'CEO', salary: 100 },
  manager: { name: 'Manager', salary: 50 },
  analyst: { name: 'Analyst', salary: 30 },
  intern: { name: 'Intern', salary: 10 },
  security: { name: 'Security', salary: 25 },
}
