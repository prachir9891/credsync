import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import Button from './Button';
import { submitBusinessInquiry } from '../../config/api';

export default function InquiryForm({
  endpoint = '/api/inquiries',
  submitLabel = 'Submit Business Inquiry',
  defaultBusinessType = '',
}) {
  const [submitState, setSubmitState] = useState({ status: 'idle', response: null, error: '' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      companyName: '',
      businessEmail: '',
      phoneNumber: '',
      businessType: defaultBusinessType,
      cityState: '',
      estimatedVolume: '',
      message: '',
    },
  });

  const onSubmit = async (values) => {
    setSubmitState({ status: 'loading', response: null, error: '' });
    try {
      const result = await submitBusinessInquiry(endpoint, values);
      setSubmitState({ status: 'success', response: result, error: '' });
      reset();
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        'Unable to submit your inquiry right now. Please verify your details and try again.';
      setSubmitState({ status: 'error', response: null, error: msg });
    }
  };

  if (submitState.status === 'success' && submitState.response) {
    return (
      <div className="rounded-3xl bg-brand-emeraldSoft/70 border border-brand-emerald/30 p-6 sm:p-8 space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-brand-emerald text-white flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-heading font-extrabold text-brand-deep">
          Inquiry Submitted
        </h3>
        <p className="text-sm sm:text-base text-brand-body leading-relaxed">
          {submitState.response.message}
        </p>
        <div className="rounded-xl bg-white border border-brand-border px-4 py-3 text-xs text-brand-deep space-y-1">
          <p>
            <span className="font-semibold">Reference ID:</span> {submitState.response.referenceId}
          </p>
          <p>
            <span className="font-semibold">Mode:</span>{' '}
            {submitState.response.mode === 'live-api'
              ? 'Confirmed by backend server'
              : 'Frontend preview validation (configure VITE_API_BASE_URL for live CRM storage)'}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setSubmitState({ status: 'idle', response: null, error: '' })}
        >
          Send Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {submitState.status === 'error' && (
        <div className="rounded-2xl bg-brand-coralSoft border border-brand-coral/30 p-4 flex items-start gap-3 text-sm text-brand-deep">
          <AlertCircle className="w-5 h-5 text-brand-coral shrink-0 mt-0.5" />
          <span>{submitState.error}</span>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-brand-deep mb-1.5">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="e.g. Rajesh Verma"
            className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-deep placeholder:text-brand-muted/60 focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/15"
            {...register('fullName', {
              required: 'Full name is required',
              minLength: { value: 2, message: 'Please enter at least 2 characters' },
            })}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-brand-coral">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-xs font-semibold text-brand-deep mb-1.5">
            Company / Store Name *
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="e.g. Horizon Mobile Distribution"
            className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-deep placeholder:text-brand-muted/60 focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/15"
            {...register('companyName', {
              required: 'Company or store name is required',
            })}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-brand-coral">{errors.companyName.message}</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="businessEmail" className="block text-xs font-semibold text-brand-deep mb-1.5">
            Business Email *
          </label>
          <input
            id="businessEmail"
            type="email"
            placeholder="name@company.com"
            className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-deep placeholder:text-brand-muted/60 focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/15"
            {...register('businessEmail', {
              required: 'Business email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
          {errors.businessEmail && (
            <p className="mt-1 text-xs text-brand-coral">{errors.businessEmail.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phoneNumber" className="block text-xs font-semibold text-brand-deep mb-1.5">
            Phone Number *
          </label>
          <input
            id="phoneNumber"
            type="tel"
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-deep placeholder:text-brand-muted/60 focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/15"
            {...register('phoneNumber', {
              required: 'Phone number is required',
              pattern: {
                value: /^[0-9+\-\s()]{8,18}$/,
                message: 'Enter a valid contact number',
              },
            })}
          />
          {errors.phoneNumber && (
            <p className="mt-1 text-xs text-brand-coral">{errors.phoneNumber.message}</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="businessType" className="block text-xs font-semibold text-brand-deep mb-1.5">
            Business Type *
          </label>
          <select
            id="businessType"
            className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-deep focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/15"
            {...register('businessType', { required: 'Please select a business type' })}
          >
            <option value="">Select type</option>
            <option value="Distributor">Distributor</option>
            <option value="Mobile Retailer">Mobile Retailer</option>
            <option value="NBFC / Lending Partner">NBFC / Lending Partner</option>
            <option value="Enterprise / Other">Enterprise / Other</option>
          </select>
          {errors.businessType && (
            <p className="mt-1 text-xs text-brand-coral">{errors.businessType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="cityState" className="block text-xs font-semibold text-brand-deep mb-1.5">
            City and State *
          </label>
          <input
            id="cityState"
            type="text"
            placeholder="e.g. Pune, Maharashtra"
            className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-deep placeholder:text-brand-muted/60 focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/15"
            {...register('cityState', { required: 'City and state are required' })}
          />
          {errors.cityState && (
            <p className="mt-1 text-xs text-brand-coral">{errors.cityState.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="estimatedVolume" className="block text-xs font-semibold text-brand-deep mb-1.5">
            Estimated Device Volume *
          </label>
          <select
            id="estimatedVolume"
            className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-deep focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/15"
            {...register('estimatedVolume', { required: 'Select estimated monthly volume' })}
          >
            <option value="">Monthly volume</option>
            <option value="1-50 devices/mo">1 – 50 devices / month</option>
            <option value="51-250 devices/mo">51 – 250 devices / month</option>
            <option value="251-1000 devices/mo">251 – 1,000 devices / month</option>
            <option value="1000+ devices/mo">1,000+ devices / month</option>
          </select>
          {errors.estimatedVolume && (
            <p className="mt-1 text-xs text-brand-coral">{errors.estimatedVolume.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold text-brand-deep mb-1.5">
          Message *
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your retail network, financing workflow, or demo goals..."
          className="w-full rounded-xl border border-brand-border bg-white px-4 py-3 text-sm text-brand-deep placeholder:text-brand-muted/60 focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/15"
          {...register('message', {
            required: 'Please enter a brief message about your requirements',
            minLength: { value: 12, message: 'Please provide at least 12 characters' },
          })}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-brand-coral">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            {submitLabel}
          </>
        )}
      </Button>
    </form>
  );
}
