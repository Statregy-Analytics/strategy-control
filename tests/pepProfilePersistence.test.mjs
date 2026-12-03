import test from 'node:test'
import assert from 'node:assert/strict'
import {
  sectionValues,
  sectionPlan,
  sectionEditable,
  sectionValidation,
} from '../src/services/clientSectionModel.js'
import { personalDetailValues } from '../src/services/personalDetailsEditor.js'
const source = {
  customerId: 'test',
  names: [],
  addresses: [],
  contacts: [
    { id: 'old', kind: 'SecondaryPhone', value: 'old', status: 'Archived', isPrimary: true },
    { id: 'active', kind: 'Email', value: 'qa@example.com', status: 'Active', isPrimary: true },
  ],
  personalDetails: {
    gender: 'Other',
    motherName: 'Original',
    nationalityCountries: [{ id: 'br' }],
    birthCountry: { id: 'pt' },
    isPoliticallyExposed: false,
    isRelatedToPoliticallyExposedPerson: true,
    politicalExposure: {
      role: 'Role',
      agency: 'Agency',
      personName: 'Fictitious',
      relationship: 'Family',
    },
  },
}
test('archived contacts do not rehydrate or reactivate during collection replacement', () => {
  const original = sectionValues('identification', source)
  assert.equal(original.secondaryPhone, '')
  const [step] = sectionPlan(
    'identification',
    source,
    { ...original, primaryEmail: 'next@example.com' },
    original,
  )
  assert.deepEqual(
    step.payload.contacts.map((c) => c.id),
    ['active'],
  )
  assert.equal(source.contacts.length, 2)
})
test('seven existing personal fields accept IDs and preserve PEP when saving/clearing', () => {
  const original = sectionValues('identification', source)
  assert.equal(original.birthCountryId, 'pt')
  assert.deepEqual(original.nationalityCountryIds, ['br'])
  assert.ok(sectionEditable('identification', source).includes('motherName'))
  const [step] = sectionPlan(
    'identification',
    source,
    { ...original, motherName: '', nationalityCountryIds: [] },
    original,
  )
  assert.equal(step.path, 'admin/customers/test/personal-details')
  assert.equal(step.payload.motherName, '')
  assert.deepEqual(step.payload.nationalityCountryIds, [])
  assert.equal(step.payload.politicalExposureRole, 'Role')
  assert.equal(step.payload.politicallyExposedPersonRelationship, 'Family')
  assert.equal(step.payload.isRelatedToPoliticallyExposedPerson, true)
  assert.ok(!Object.hasOwn(step.payload, 'primaryEmail'))
  assert.equal(personalDetailValues().birthCountryId, null)
  assert.equal(personalDetailValues(null).birthCountryId, null)
  assert.equal(sectionValues('identification', { contacts: null }).secondaryPhone, '')
  assert.ok(
    sectionValidation(
      'identification',
      { ...original, nationalityCountryIds: ['br', 'br'] },
      source,
    ).nationalityCountryIds,
  )
})
test('unrelated contact edits never write personal details; automatic zone uses API clear contract', () => {
  const original = sectionValues('identification', source)
  assert.equal(
    sectionPlan('identification', source, { ...original, mobilePhone: '+12025550103' }, original)
      .length,
    1,
  )
  assert.equal(
    sectionPlan('preferences', { customerId: 'test' }, { timeZoneId: null }, {})[0].payload
      .timeZoneId,
    '',
  )
})
