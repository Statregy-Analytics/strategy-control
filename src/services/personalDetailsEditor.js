export const personalDetailFields = [
  'gender',
  'maritalStatus',
  'nationalityCountryIds',
  'birthCountryId',
  'birthCity',
  'motherName',
  'fatherName',
]
export function personalDetailValues(p = {}) {
  p ||= {}
  return {
    gender: p.gender || '',
    maritalStatus: p.maritalStatus || '',
    nationalityCountryIds: [
      ...(p.nationalityCountryIds || p.nationalityCountries?.map((c) => c.id) || []),
    ],
    birthCountryId: p.birthCountryId || p.birthCountry?.id || null,
    birthCity: p.birthCity || '',
    motherName: p.motherName || '',
    fatherName: p.fatherName || '',
  }
}
export function personalDetailPayload(p, draft) {
  const payload = { ...personalDetailValues(p), ...draft }
  // Preserve the declaration when editing unrelated fields; API reads use nested PEP data.
  for (const key of [
    'nationality',
    'birthState',
    'isPoliticallyExposed',
    'isRelatedToPoliticallyExposedPerson',
    'politicalExposureDetails',
  ])
    if (Object.hasOwn(p, key)) payload[key] = p[key]
  for (const [request, response] of Object.entries({
    politicalExposureRole: 'role',
    politicalExposureAgency: 'agency',
    politicalExposurePeriod: 'period',
    politicallyExposedPersonName: 'personName',
    politicallyExposedPersonRelationship: 'relationship',
  }))
    payload[request] = p[request] ?? p.politicalExposure?.[response] ?? null
  return payload
}
