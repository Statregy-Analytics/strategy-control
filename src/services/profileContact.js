// Historical contacts stay in the response, but must never be displayed or resubmitted.
export const activeProfileContacts = (rows = []) =>
  (rows || []).filter((row) => (!row.status || row.status === 'Active') && !row.archivedAtUtc)
