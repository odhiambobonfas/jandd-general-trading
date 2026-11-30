export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePhone = (phone) => {
  const digits = phone.replace(/[^0-9]/g, '')
  return digits.length >= 9 && digits.length <= 15
}
