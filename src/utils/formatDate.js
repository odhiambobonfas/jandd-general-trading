export const formatDate = (dateString) => {
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', options)
}

export const formatDateShort = (dateString) => {
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  }
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', options)
}
