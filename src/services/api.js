import { PRODUCTS_CATALOGUE } from '../constants/products';

const STORAGE_KEYS = {
  BUYER_ENQUIRIES: 'vyora_buyer_enquiries_v1',
  SUPPLIER_APPLICATIONS: 'vyora_supplier_applications_v1',
};

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchProducts() {
  return PRODUCTS_CATALOGUE;
}

export async function fetchProductBySlug(slug) {
  return PRODUCTS_CATALOGUE.find((item) => item.slug === slug) || null;
}

export async function submitBuyerEnquiry(payload) {
  await delay(500);
  const referenceId = `VG-RFQ-${Date.now().toString().slice(-6)}`;
  const record = {
    referenceId,
    submittedAt: new Date().toISOString(),
    ...payload,
  };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.BUYER_ENQUIRIES) || '[]');
    existing.unshift(record);
    localStorage.setItem(STORAGE_KEYS.BUYER_ENQUIRIES, JSON.stringify(existing.slice(0, 25)));
  } catch {
    // Ignore storage quota issues in restricted browsers
  }

  return { ok: true, referenceId, record };
}

export async function submitSupplierApplication(payload) {
  await delay(500);
  const referenceId = `VG-FAC-${Date.now().toString().slice(-6)}`;
  const record = {
    referenceId,
    submittedAt: new Date().toISOString(),
    ...payload,
  };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUPPLIER_APPLICATIONS) || '[]');
    existing.unshift(record);
    localStorage.setItem(STORAGE_KEYS.SUPPLIER_APPLICATIONS, JSON.stringify(existing.slice(0, 25)));
  } catch {
    // Ignore storage quota issues in restricted browsers
  }

  return { ok: true, referenceId, record };
}

