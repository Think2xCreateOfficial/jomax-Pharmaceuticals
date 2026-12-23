// @ts-ignore Node type definitions are not configured in this project.
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  detailedEnquirySchema,
  normalizeIndianPhone,
  quickEnquirySchema,
} from '../src/schemas/enquiry.schema.ts';
import {
  buildDetailedEnquiryMessage,
  buildDetailedMailtoHref,
  buildQuickEnquiryMessage,
  buildQuickMailtoHref,
} from '../src/lib/enquiry.ts';
import {
  buildDetailedWhatsAppHref,
  buildQuickWhatsAppHref,
  isWhatsAppEnabled,
} from '../src/lib/whatsapp.ts';
import {
  PRODUCTS,
  validateProductsIntegrity,
} from '../src/data/products.ts';
import { PRODUCT_CATEGORIES } from '../src/data/categories.ts';
import { FAQ_ITEMS } from '../src/data/faq.ts';
import { siteConfig } from '../src/config/site.config.ts';

test('catalogue contains exact 4 verified products across 3 categories and 6 FAQs', () => {
  assert.doesNotThrow(() => validateProductsIntegrity(PRODUCTS));
  assert.equal(PRODUCTS.length, 4);
  assert.equal(PRODUCT_CATEGORIES.length, 3);
  assert.equal(FAQ_ITEMS.length, 6);
  assert.deepEqual(
    PRODUCTS.map((p) => p.name),
    ['PANOMAK DSR', 'PANOMAK 40', 'Joyful Forte', 'Acemak P'],
  );
  assert.deepEqual(
    PRODUCTS.map((p) => p.mrp),
    ['₹110 / Strip', '₹75 / Strip', '₹135 / Strip', '₹55 / Strip'],
  );
  assert.deepEqual(
    PRODUCTS.map((p) => p.packSize),
    ['10 × 10 capsules', '10 × 10 tablets', '10 × 10 tablets', '10 × 10 tablets'],
  );
});

test('validateProductsIntegrity detects duplicate product IDs', () => {
  assert.throws(
    () => validateProductsIntegrity([PRODUCTS[0], PRODUCTS[0]]),
    /duplicate product ID/i,
  );
});

test('normalizeIndianPhone normalizes 10-digit and 91-prefixed numbers cleanly', () => {
  assert.equal(normalizeIndianPhone('8489082417'), '+91 84890 82417');
  assert.equal(normalizeIndianPhone('918489082417'), '+91 84890 82417');
});

test('quickEnquirySchema validates and builds expected mailto message', () => {
  const parsed = quickEnquirySchema.safeParse({
    fullName: '  R. Karthik  ',
    phone: '9876543210',
    businessType: 'Pharmacy / Medical Store',
  });

  assert.equal(parsed.success, true);
  if (!parsed.success) return;

  const msg = buildQuickEnquiryMessage(parsed.data);
  assert.ok(msg.includes('Name: R. Karthik'));
  assert.ok(msg.includes('Phone: +91 98765 43210'));
  assert.ok(msg.includes('Business Type: Pharmacy / Medical Store'));

  const mailto = buildQuickMailtoHref(parsed.data);
  assert.ok(mailto.startsWith(`mailto:${siteConfig.contact.email}?subject=`));

  assert.equal(isWhatsAppEnabled(), true);
  const waHref = buildQuickWhatsAppHref(parsed.data);
  assert.ok(waHref.startsWith(`https://wa.me/${siteConfig.contact.whatsappDigits}?text=`));
  assert.ok(waHref.includes(encodeURIComponent('R. Karthik')));
});

test('detailedEnquirySchema rejects invalid fields and formats valid enquiry cleanly', () => {
  const invalid = detailedEnquirySchema.safeParse({
    fullName: ' ',
    organizationName: '',
    phone: '123',
    email: 'bad-email',
    businessType: 'InvalidOption',
    businessLocation: '',
    enquiryType: '',
    message: 'Hi',
  });
  assert.equal(invalid.success, false);

  const valid = detailedEnquirySchema.safeParse({
    fullName: '  V. Senthil  ',
    organizationName: '  Lakshmi Medicals  ',
    phone: '+91 98765 43210',
    email: '',
    businessType: 'Distributor',
    businessLocation: 'Coimbatore',
    enquiryType: 'Distribution Discussion',
    message: 'Requesting product portfolio and contact details.',
  });
  assert.equal(valid.success, true);
  if (!valid.success) return;

  const body = buildDetailedEnquiryMessage(valid.data);
  assert.ok(body.includes('Organization: Lakshmi Medicals'));
  assert.ok(body.includes('Location: Coimbatore'));
  assert.ok(!body.includes('Email:'));

  const mailto = buildDetailedMailtoHref(valid.data);
  assert.ok(mailto.includes(encodeURIComponent('Lakshmi Medicals')));

  const waHref = buildDetailedWhatsAppHref(valid.data);
  assert.ok(waHref.startsWith(`https://wa.me/${siteConfig.contact.whatsappDigits}?text=`));
  assert.ok(waHref.includes(encodeURIComponent('Lakshmi Medicals')));
});
