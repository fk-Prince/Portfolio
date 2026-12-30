export function experience(since, until) {
  const [startYear, startMonth] = since.split('-').map(Number)
  const [endYear, endMonth] = until.split('-').map(Number)
  const months = Math.max(1, (endYear - startYear) * 12 + endMonth - startMonth)
  if (months < 12) return `${months} ${months === 1 ? 'month' : 'months'} of experience`
  const years = Math.floor(months / 6) / 2
  return `${years} ${years === 1 ? 'year' : 'years'} of experience`
}

export function longDate(day) {
  return new Date(day).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
}
