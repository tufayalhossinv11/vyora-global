import { useState, useEffect } from 'react';
import { Upload, CheckCircle2, AlertCircle, FileText, X, ArrowRight } from 'lucide-react';
import { submitBuyerEnquiry } from '../../services/api';

const BUYER_CATEGORIES = [
  "Men's",
  "Women's",
  'Kids',
  'Denim',
  'Knit',
  'Woven',
  'Sweater',
  'Activewear',
  'Outerwear',
  'Other',
];

function mapCategoryParam(param) {
  if (!param) return '';
  if (param === 'Men') return "Men's";
  if (param === 'Women') return "Women's";
  return BUYER_CATEGORIES.includes(param) ? param : '';
}

export default function BuyerEnquiryForm({ prefillCategory = '', prefillProduct = '' }) {
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    businessEmail: '',
    country: '',
    whatsapp: '',
    productCategory: mapCategoryParam(prefillCategory),
    estimatedQuantity: '',
    targetPrice: '',
    targetDeliveryDate: '',
    message: prefillProduct ? `Enquiry regarding: ${prefillProduct}\n` : '',
  });
  const [attachment, setAttachment] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    if (prefillCategory || prefillProduct) {
      setForm((prev) => ({
        ...prev,
        productCategory: mapCategoryParam(prefillCategory) || prev.productCategory,
        message:
          prefillProduct && !prev.message.includes(prefillProduct)
            ? `Enquiry regarding: ${prefillProduct}\n${prev.message}`
            : prev.message,
      }));
    }
  }, [prefillCategory, prefillProduct]);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.companyName.trim()) next.companyName = 'Company name is required.';
    if (!form.businessEmail.trim()) {
      next.businessEmail = 'Business email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      next.businessEmail = 'Enter a valid business email address.';
    }
    if (!form.country.trim()) next.country = 'Destination country is required.';
    if (!form.productCategory) next.productCategory = 'Please select a product category.';
    if (!form.message.trim()) next.message = 'Please share your product requirements.';
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, attachment: 'File must be under 15 MB.' }));
      return;
    }
    setErrors((prev) => ({ ...prev, attachment: undefined }));
    setAttachment({ name: file.name, sizeKb: Math.round(file.size / 1024) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitBuyerEnquiry({
        ...form,
        attachmentName: attachment?.name || null,
      });
      setSubmittedRef(res.referenceId);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-card border border-vyora-green/30 bg-vyora-ivory p-8 sm:p-10 text-center">
        <div className="w-12 h-12 rounded-full bg-vyora-green text-white flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <span className="eyebrow">Enquiry Received</span>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase text-vyora-black">
          Thank You, {form.fullName}.
        </h3>
        <p className="mt-3 text-sm text-vyora-muted max-w-md mx-auto leading-relaxed">
          Your buyer sourcing enquiry has been logged under reference{' '}
          <strong className="text-vyora-black">{submittedRef}</strong>. Our Dhaka merchandising team
          reviews all RFQs and responds within 24–48 business hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setAttachment(null);
            setForm({
              fullName: '',
              companyName: '',
              businessEmail: '',
              country: '',
              whatsapp: '',
              productCategory: '',
              estimatedQuantity: '',
              targetPrice: '',
              targetDeliveryDate: '',
              message: '',
            });
          }}
          className="mt-6 btn-outline-dark"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-card border border-vyora-border bg-white p-6 sm:p-10 shadow-editorial"
    >
      <div className="mb-8">
        <span className="eyebrow">Request a Quote</span>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase text-vyora-black">
          Tell Us What You Need.
        </h3>
        <p className="mt-2 text-sm text-vyora-muted">
          Share your product specifications, target quantity, and tech pack. Fields marked with *
          are required.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="e.g. Sarah Mitchell"
            className="input-vyora"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Company Name *
          </label>
          <input
            type="text"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="e.g. Northstar Apparel Group"
            className="input-vyora"
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.companyName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Business Email *
          </label>
          <input
            type="email"
            name="businessEmail"
            value={form.businessEmail}
            onChange={handleChange}
            placeholder="name@company.com"
            className="input-vyora"
          />
          {errors.businessEmail && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.businessEmail}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Country *
          </label>
          <input
            type="text"
            name="country"
            value={form.country}
            onChange={handleChange}
            placeholder="e.g. United Kingdom, USA, Germany"
            className="input-vyora"
          />
          {errors.country && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.country}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            WhatsApp / Phone
          </label>
          <input
            type="tel"
            name="whatsapp"
            value={form.whatsapp}
            onChange={handleChange}
            placeholder="+44 / +1 / +880 ..."
            className="input-vyora"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Product Category *
          </label>
          <select
            name="productCategory"
            value={form.productCategory}
            onChange={handleChange}
            className="input-vyora"
          >
            <option value="">Select category...</option>
            {BUYER_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.productCategory && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.productCategory}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Estimated Quantity (pcs)
          </label>
          <input
            type="text"
            name="estimatedQuantity"
            value={form.estimatedQuantity}
            onChange={handleChange}
            placeholder="e.g. 2,000 pcs per style"
            className="input-vyora"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Target Price (FOB USD)
          </label>
          <input
            type="text"
            name="targetPrice"
            value={form.targetPrice}
            onChange={handleChange}
            placeholder="e.g. $6.50 – $8.00 / pc"
            className="input-vyora"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Target Delivery Date
          </label>
          <input
            type="date"
            name="targetDeliveryDate"
            value={form.targetDeliveryDate}
            onChange={handleChange}
            className="input-vyora"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Message / Product Requirements *
          </label>
          <textarea
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Describe fabric GSM, wash/print details, size range, compliance requirements, or target destination port..."
            className="input-vyora resize-y"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
            </p>
          )}
        </div>

        {/* Tech Pack Upload */}
        <div id="tech-pack" className="md:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Upload Tech Pack / Reference Images
          </label>
          <label className="flex flex-col items-center justify-center rounded-card border-2 border-dashed border-[#D8D3C8] bg-vyora-ivory/50 px-6 py-7 cursor-pointer hover:border-vyora-gold transition-colors text-center">
            <Upload className="w-6 h-6 text-vyora-gold mb-2" />
            <span className="text-sm font-semibold text-vyora-black">
              Click to upload Tech Pack or Reference File
            </span>
            <span className="mt-1 text-xs text-vyora-muted">
              PDF, AI, XLSX, JPG, PNG — up to 15 MB
            </span>
            <input
              type="file"
              accept=".pdf,.ai,.xlsx,.xls,.csv,.jpg,.jpeg,.png,.zip"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          {attachment && (
            <div className="mt-3 flex items-center justify-between rounded-btn border border-vyora-border bg-vyora-ivory px-4 py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-vyora-black">
                <FileText className="w-4 h-4 text-vyora-gold" />
                {attachment.name} ({attachment.sizeKb} KB)
              </span>
              <button
                type="button"
                onClick={() => setAttachment(null)}
                aria-label="Remove uploaded file"
                className="text-vyora-muted hover:text-vyora-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {errors.attachment && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.attachment}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-vyora-border">
        <p className="text-xs text-vyora-muted">
          Confidentiality assured. Tech packs are never shared without buyer authorization.
        </p>
        <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
          {submitting ? 'Submitting Enquiry...' : 'Send Enquiry'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}

