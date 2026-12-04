// Presentation mask. Never run this over masked account numbers returned by the API.
export function bankAccountEntry(input) {
  const clean = String(input || '')
    .toUpperCase()
    .replace(/[^0-9X]/g, '')
  const branch = clean.slice(0, 4).replace(/X/g, '')
  let account = clean.slice(4).slice(0, 13)
  account = account.replace(/X(?=.)/g, '')
  const number = account.length > 1 ? account.slice(0, -1) : account
  const digit = account.length > 1 ? account.slice(-1) : null
  return {
    branch,
    accountNumber: number,
    accountDigit: digit,
    text: branch + (account ? ' / ' + (account.length > 1 ? number + '-' + digit : account) : ''),
  }
}
export function validBankAccountEntry(form) {
  return (
    /^\d{4}$/.test(form.branch || '') &&
    /^\d{1,13}$/.test(form.accountNumber || '') &&
    (!form.accountDigit || /^[0-9X]$/.test(form.accountDigit)) &&
    String(form.accountNumber || '').length + String(form.accountDigit || '').length <= 13
  )
}
