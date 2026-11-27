import { useState } from 'react';
import { Upload, CheckCircle2, AlertCircle, FileText, X, ArrowRight } from 'lucide-react';
import { submitSupplierApplication } from '../../services/api';

export default function SupplierPartnerForm() {
  const [form, setForm] = useState({
    factoryName: '',
    location: '',
    productCategories: '',
    monthlyCapacity: '',
    certifications: '',
    majorBuyers: '',
    contactPerson: '',
    email: '',
    phone: '',
  });
  const [profileFile, setProfileFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.factoryName.trim()) next.factoryName = 'Factory name is required.';
    if (!form.location.trim()) next.location = 'Factory location is required.';
    if (!form.productCategories.trim()) next.productCategories = 'Product categories are required.';
    if (!form.monthlyCapacity.trim()) next.monthlyCapacity = 'Monthly capacity is required.';
    if (!form.contactPerson.trim()) next.contactPerson = 'Contact person name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Valid business email is required.';
    }
    if (!form.phone.trim()) next.phone = 'Phone / WhatsApp number is required.';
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
    setProfileFile({ name: file.name, sizeKb: Math.round(file.size / 1024) });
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
      const res = await submitSupplierApplication({
        ...form,
        factoryProfileFile: profileFile?.name || null,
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
        <span className="eyebrow">Partner Application Received</span>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase text-vyora-black">
          Application Logged — {submittedRef}
        </h3>
        <p className="mt-3 text-sm text-vyora-muted max-w-md mx-auto leading-relaxed">
          Thank you for applying to join Vyora Global&apos;s manufacturing network. Our vendor
          compliance &amp; sourcing team will review your profile and contact {form.contactPerson}.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setProfileFile(null);
            setForm({
              factoryName: '',
              location: '',
              productCategories: '',
              monthlyCapacity: '',
              certifications: '',
              majorBuyers: '',
              contactPerson: '',
              email: '',
              phone: '',
            });
          }}
          className="mt-6 btn-outline-dark"
        >
          Register Another Facility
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
        <span className="eyebrow">Manufacturing Partner Onboarding</span>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase text-vyora-black">
          Become Our Manufacturing Partner.
        </h3>
        <p className="mt-2 text-sm text-vyora-muted">
          Partner with Vyora Global and connect your verified manufacturing capabilities with
          international fashion buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Factory Name *
          </label>
          <input
            type="text"
            name="factoryName"
            value={form.factoryName}
            onChange={handleChange}
            placeholder="Registered Factory Name"
            className="input-vyora"
          />
          {errors.factoryName && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.factoryName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Location *
          </label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Gazipur, Savar, Ashulia, Narayanganj, Chattogram"
            className="input-vyora"
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.location}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Product Categories *
          </label>
          <input
            type="text"
            name="productCategories"
            value={form.productCategories}
            onChange={handleChange}
            placeholder="e.g. Knitwear, Denim, Woven Shirts, Sweaters"
            className="input-vyora"
          />
          {errors.productCategories && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.productCategories}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Monthly Capacity *
          </label>
          <input
            type="text"
            name="monthlyCapacity"
            value={form.monthlyCapacity}
            onChange={handleChange}
            placeholder="e.g. 250,000 pcs / month"
            className="input-vyora"
          />
          {errors.monthlyCapacity && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.monthlyCapacity}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Certifications &amp; Audits
          </label>
          <input
            type="text"
            name="certifications"
            value={form.certifications}
            onChange={handleChange}
            placeholder="e.g. BSCI, SEDEX, WRAP, OEKO-TEX, GOTS, LEED"
            className="input-vyora"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Major Export Markets / Buyers
          </label>
          <input
            type="text"
            name="majorBuyers"
            value={form.majorBuyers}
            onChange={handleChange}
            placeholder="e.g. EU & UK Retail Brands"
            className="input-vyora"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Contact Person *
          </label>
          <input
            type="text"
            name="contactPerson"
            value={form.contactPerson}
            onChange={handleChange}
            placeholder="Director / Marketing Head Name"
            className="input-vyora"
          />
          {errors.contactPerson && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.contactPerson}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Business Email *
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="factory@domain.com"
            className="input-vyora"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+880 1XXX-XXXXXX"
            className="input-vyora"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
            </p>
          )}
        </div>

        {/* Factory Profile Upload */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black mb-1.5">
            Factory Profile Upload (PDF / Deck)
          </label>
          <label className="flex flex-col items-center justify-center rounded-card border-2 border-dashed border-[#D8D3C8] bg-vyora-ivory/50 px-6 py-6 cursor-pointer hover:border-vyora-gold transition-colors text-center">
            <Upload className="w-5 h-5 text-vyora-gold mb-1.5" />
            <span className="text-sm font-semibold text-vyora-black">
              Upload Company &amp; Compliance Profile
            </span>
            <span className="mt-1 text-xs text-vyora-muted">PDF, PPTX, DOCX — up to 15 MB</span>
            <input
              type="file"
              accept=".pdf,.ppt,.pptx,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          {profileFile && (
            <div className="mt-3 flex items-center justify-between rounded-btn border border-vyora-border bg-vyora-ivory px-4 py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-vyora-black">
                <FileText className="w-4 h-4 text-vyora-gold" />
                {profileFile.name} ({profileFile.sizeKb} KB)
              </span>
              <button
                type="button"
                onClick={() => setProfileFile(null)}
                aria-label="Remove profile file"
                className="text-vyora-muted hover:text-vyora-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-end pt-6 border-t border-vyora-border">
        <button type="submit" disabled={submitting} className="btn-dark w-full sm:w-auto">
          {submitting ? 'Submitting Profile...' : 'Submit Partner Application'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}

