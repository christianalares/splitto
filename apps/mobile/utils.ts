export const getUserInitials = (name: string) => {
  const chunks = name.split(' ')

  if (chunks.length < 2) {
    return name.substring(0, 2).toUpperCase()
  }

  return `${chunks[0].substring(0, 1)}${chunks[1].substring(0, 1)}`.toUpperCase()
}
