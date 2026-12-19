import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildWhatsappUrl,
  filterSkillCategories,
  formatContactEmailBody,
  getCopyrightYear,
  getNextTitleIndex,
  hasValidationErrors,
  isValidExternalUrl,
  sanitizeWhatsappNumber,
  validateContactForm,
} from './portfolioHelpers';

test('isValidExternalUrl accepts only http/https URLs and rejects empty or hash placeholders', () => {
  assert.equal(isValidExternalUrl(''), false);
  assert.equal(isValidExternalUrl('   '), false);
  assert.equal(isValidExternalUrl('#'), false);
  assert.equal(isValidExternalUrl('javascript:alert(1)'), false);
  assert.equal(isValidExternalUrl('https://github.com/adeel'), true);
  assert.equal(isValidExternalUrl('http://example.com'), true);
});

test('sanitizeWhatsappNumber strips spaces, plus sign, and punctuation', () => {
  assert.equal(sanitizeWhatsappNumber('+92 313-130-9229'), '923131309229');
});

test('buildWhatsappUrl encodes prefilled message cleanly', () => {
  const url = buildWhatsappUrl('+92 3131309229', 'Hello Adeel, I need a website!');
  assert.equal(
    url,
    'https://wa.me/923131309229?text=Hello%20Adeel%2C%20I%20need%20a%20website!',
  );
});

test('buildMailtoUrl and formatContactEmailBody produce proper encoded email payload', () => {
  const body = formatContactEmailBody({
    name: ' Sara Khan ',
    email: 'sara@example.com ',
    subject: 'WordPress Build',
    message: 'Looking to hire for a custom WordPress project.',
  });
  assert.equal(
    body,
    'Name: Sara Khan\nEmail: sara@example.com\n\nLooking to hire for a custom WordPress project.',
  );
  const url = buildMailtoUrl('adeel.tariq2k20@gmail.com', 'Project Inquiry', body);
  assert.ok(url.startsWith('mailto:adeel.tariq2k20@gmail.com?subject=Project%20Inquiry&body='));
  assert.ok(url.includes('Sara%20Khan'));
});

test('validateContactForm rejects empty or malformed inputs and accepts valid submissions', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Ali Raza',
    email: 'ali@company.com',
    subject: 'Frontend Opportunity',
    message: 'We would love to schedule a brief intro call regarding our remote role.',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('filterSkillCategories returns all categories or only the selected category', () => {
  const sample = [
    {id: 'frontend', label: 'Frontend', summary: '', items: []},
    {id: 'cms', label: 'CMS', summary: '', items: []},
  ];
  assert.equal(filterSkillCategories(sample, 'all').length, 2);
  assert.deepEqual(
    filterSkillCategories(sample, 'cms').map((c) => c.id),
    ['cms'],
  );
  assert.equal(filterSkillCategories(sample, 'missing').length, 0);
});

test('getCopyrightYear returns the provided date year and getNextTitleIndex wraps cleanly', () => {
  assert.equal(getCopyrightYear(new Date('2026-12-19T00:00:00Z')), 2026);
  assert.equal(getNextTitleIndex(0, 4), 1);
  assert.equal(getNextTitleIndex(3, 4), 0);
  assert.equal(getNextTitleIndex(0, 0), 0);
});
