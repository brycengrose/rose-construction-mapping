import { companyConfig } from '@/config/company';
import { useForm } from '@/hooks';
import { CheckIcon, ChevronDownIcon } from './icons';
import { classNames } from '@/utils/helpers';
import { useState, useRef, useEffect } from 'react';

interface QuoteFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  projectType: string;
  projectLocation: string;
  timeline: string;
  servicesNeeded: string[];
  projectDescription: string;
  preferredContact: string;
}

const initialFormData: QuoteFormData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  projectType: '',
  projectLocation: '',
  timeline: '',
  servicesNeeded: [],
  projectDescription: '',
  preferredContact: 'email',
};

function validateForm(values: QuoteFormData) {
  const errors: Partial<Record<keyof QuoteFormData, string>> = {};

  if (!values.name.trim()) errors.name = 'Name is required';
  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Invalid email format';
  if (!values.phone.trim()) errors.phone = 'Phone is required';
  if (!values.projectType) errors.projectType = 'Please select a project type';
  if (!values.projectLocation.trim()) errors.projectLocation = 'Project location is required';
  if (!values.timeline) errors.timeline = 'Please select a timeline';
  if (!values.projectDescription.trim()) errors.projectDescription = 'Project description is required';
  if (values.servicesNeeded.length === 0) errors.servicesNeeded = 'Select at least one service';

  return errors;
}

export function QuoteForm() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  } = useForm<QuoteFormData>(initialFormData, validateForm);

  const onSubmit = async (data: QuoteFormData) => {
    setFormState('submitting');
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Quote request submitted:', data);
      setFormState('success');
      reset();
    } catch {
      setFormState('error');
      setErrorMessage('Something went wrong. Please try again or contact us directly.');
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit(onSubmit);
  };

  useEffect(() => {
    if (formState === 'success') {
      const timer = setTimeout(() => {
        setFormState('idle');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [formState]);

  if (formState === 'success') {
    return (
      <div className="text-center py-12 animate-fade-in" role="status" aria-live="polite">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--color-accent-light)] flex items-center justify-center">
          <CheckIcon className="w-10 h-10 text-[var(--color-accent)]" />
        </div>
        <h3 className="text-2xl font-bold text-[var(--color-charcoal)] mb-2">Quote Request Sent!</h3>
        <p className="text-[var(--color-gray-600)] mb-6 max-w-md mx-auto">
          Thank you for your request. We'll review your project details and get back to you within one business day.
        </p>
        <button
          onClick={() => setFormState('idle')}
          className="btn-secondary"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleFormSubmit} className="space-y-6" noValidate aria-label="Quote request form">
      {formState === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="label-field">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            className={classNames('input-field', touched.name && errors.name && 'border-red-500 focus:border-red-500')}
            placeholder="John Smith"
            aria-invalid={touched.name && !!errors.name}
            aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
          />
          {touched.name && errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="label-field">Company (Optional)</label>
          <input
            type="text"
            id="company"
            name="company"
            value={values.company}
            onChange={(e) => handleChange('company', e.target.value)}
            className="input-field"
            placeholder="ABC Construction Inc."
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="label-field">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            className={classNames('input-field', touched.email && errors.email && 'border-red-500 focus:border-red-500')}
            placeholder="john@company.com"
            aria-invalid={touched.email && !!errors.email}
            aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
          />
          {touched.email && errors.email && (
            <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="label-field">Phone *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            className={classNames('input-field', touched.phone && errors.phone && 'border-red-500 focus:border-red-500')}
            placeholder="(555) 123-4567"
            aria-invalid={touched.phone && !!errors.phone}
            aria-describedby={touched.phone && errors.phone ? 'phone-error' : undefined}
          />
          {touched.phone && errors.phone && (
            <p id="phone-error" className="mt-1 text-sm text-red-600" role="alert">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="projectType" className="label-field">Project Type *</label>
        <div className="relative">
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={(e) => handleChange('projectType', e.target.value)}
            onBlur={() => handleBlur('projectType')}
            className={classNames('input-field appearance-none pr-10', touched.projectType && errors.projectType && 'border-red-500 focus:border-red-500')}
            aria-invalid={touched.projectType && !!errors.projectType}
            aria-describedby={touched.projectType && errors.projectType ? 'projectType-error' : undefined}
          >
            <option value="">Select project type</option>
            {companyConfig.projectTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-gray-400)] pointer-events-none" />
        </div>
        {touched.projectType && errors.projectType && (
          <p id="projectType-error" className="mt-1 text-sm text-red-600" role="alert">{errors.projectType}</p>
        )}
      </div>

      <div>
        <label htmlFor="projectLocation" className="label-field">Project Location *</label>
        <input
          type="text"
          id="projectLocation"
          name="projectLocation"
          value={values.projectLocation}
          onChange={(e) => handleChange('projectLocation', e.target.value)}
          onBlur={() => handleBlur('projectLocation')}
          className={classNames('input-field', touched.projectLocation && errors.projectLocation && 'border-red-500 focus:border-red-500')}
          placeholder="123 Main St, City, State"
          aria-invalid={touched.projectLocation && !!errors.projectLocation}
          aria-describedby={touched.projectLocation && errors.projectLocation ? 'projectLocation-error' : undefined}
        />
        {touched.projectLocation && errors.projectLocation && (
          <p id="projectLocation-error" className="mt-1 text-sm text-red-600" role="alert">{errors.projectLocation}</p>
        )}
      </div>

      <div>
        <label htmlFor="timeline" className="label-field">Desired Timeline *</label>
        <div className="relative">
          <select
            id="timeline"
            name="timeline"
            value={values.timeline}
            onChange={(e) => handleChange('timeline', e.target.value)}
            onBlur={() => handleBlur('timeline')}
            className={classNames('input-field appearance-none pr-10', touched.timeline && errors.timeline && 'border-red-500 focus:border-red-500')}
            aria-invalid={touched.timeline && !!errors.timeline}
            aria-describedby={touched.timeline && errors.timeline ? 'timeline-error' : undefined}
          >
            <option value="">Select timeline</option>
            <option value="asap">ASAP / Urgent</option>
            <option value="1-2-weeks">1-2 Weeks</option>
            <option value="3-4-weeks">3-4 Weeks</option>
            <option value="1-2-months">1-2 Months</option>
            <option value="flexible">Flexible / Planning Phase</option>
          </select>
          <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-gray-400)] pointer-events-none" />
        </div>
        {touched.timeline && errors.timeline && (
          <p id="timeline-error" className="mt-1 text-sm text-red-600" role="alert">{errors.timeline}</p>
        )}
      </div>

      <div>
        <label className="label-field">Services Needed *</label>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {companyConfig.services.map((service) => (
            <label
              key={service.id}
              className={classNames(
                'flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all',
                values.servicesNeeded.includes(service.id)
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
                  : 'border-[var(--color-gray-200)] hover:border-[var(--color-accent)]/50'
              )}
            >
              <input
                type="checkbox"
                name="servicesNeeded"
                value={service.id}
                checked={values.servicesNeeded.includes(service.id)}
                onChange={(e) => {
                  if (e.target.checked) {
                    handleChange('servicesNeeded', [...values.servicesNeeded, service.id]);
                  } else {
                    handleChange('servicesNeeded', values.servicesNeeded.filter(s => s !== service.id));
                  }
                }}
                className="w-4 h-4 rounded border-[var(--color-gray-300)] text-[var(--color-accent)] focus:ring-[var(--color-accent)] focus:ring-2"
                aria-describedby={touched.servicesNeeded && errors.servicesNeeded ? 'services-error' : undefined}
              />
              <span className="text-sm font-medium text-[var(--color-charcoal)]">{service.title}</span>
            </label>
          ))}
        </div>
        {touched.servicesNeeded && errors.servicesNeeded && (
          <p id="services-error" className="mt-1 text-sm text-red-600" role="alert">{errors.servicesNeeded}</p>
        )}
      </div>

      <div>
        <label htmlFor="projectDescription" className="label-field">Project Description *</label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          value={values.projectDescription}
          onChange={(e) => handleChange('projectDescription', e.target.value)}
          onBlur={() => handleBlur('projectDescription')}
          rows={4}
          className={classNames('input-field resize-y min-h-[120px]', touched.projectDescription && errors.projectDescription && 'border-red-500 focus:border-red-500')}
          placeholder="Describe your project scope, requirements, deliverables needed, and any special considerations..."
          aria-invalid={touched.projectDescription && !!errors.projectDescription}
          aria-describedby={touched.projectDescription && errors.projectDescription ? 'projectDescription-error' : undefined}
        />
        {touched.projectDescription && errors.projectDescription && (
          <p id="projectDescription-error" className="mt-1 text-sm text-red-600" role="alert">{errors.projectDescription}</p>
        )}
      </div>

      <div>
        <label className="label-field">Preferred Contact Method</label>
        <div className="flex gap-6">
          {['email', 'phone', 'either'].map((method) => (
            <label
              key={method}
              className={classNames(
                'flex items-center gap-2 cursor-pointer',
                values.preferredContact === method && 'text-[var(--color-accent)]'
              )}
            >
              <input
                type="radio"
                name="preferredContact"
                value={method}
                checked={values.preferredContact === method}
                onChange={(e) => handleChange('preferredContact', e.target.value)}
                className="w-4 h-4 text-[var(--color-accent)] border-[var(--color-gray-300)] focus:ring-[var(--color-accent)]"
              />
              <span className="text-[var(--color-gray-700)] capitalize">{method}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="p-4 bg-[var(--color-gray-50)] rounded-xl border border-[var(--color-gray-200)]">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="fileUpload"
            className="w-4 h-4 mt-0.5 rounded border-[var(--color-gray-300)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
          />
          <span className="text-sm text-[var(--color-gray-700)]">
            I have plans, plats, or documents to share (file upload placeholder — attach files in follow-up email)
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={classNames('btn-primary w-full py-4 text-lg', isSubmitting && 'opacity-75')}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Submitting...
          </>
        ) : (
          'Submit Request'
        )}
      </button>

      <p className="text-center text-sm text-[var(--color-gray-500)]">
        By submitting, you agree to be contacted regarding your project inquiry. We respect your privacy.
      </p>
    </form>
  );
}