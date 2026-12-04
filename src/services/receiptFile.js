export const receiptAccept = '.pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg'
export function validReceiptFile(file) {
  if (!(file?.size > 0)) return false
  const expected = /\.pdf$/i.test(file.name)
    ? 'application/pdf'
    : /\.png$/i.test(file.name)
      ? 'image/png'
      : /\.jpe?g$/i.test(file.name)
        ? 'image/jpeg'
        : null
  return Boolean(expected && (!file.type || file.type === expected))
}
