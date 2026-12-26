import { Check, Copy, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  type RegistrationRecord,
} from '../data/symposiumData';
import { BorderBeam } from './BorderBeam';

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
  registrations: RegistrationRecord[];
  onSubmitRegistration: (
    payload: Omit<RegistrationRecord, 'id' | 'submittedAt'>
  ) => RegistrationRecord;
  onDeleteRegistration: (id: string) => void;
}

type ModalTab = 'register' | 'passes';

export function RegistrationModal({
  open,
  onClose,
  registrations,
  onSubmitRegistration,
  onDeleteRegistration,
}: RegistrationModalProps) {
  const [modalTab, setModalTab] = useState<ModalTab>('register');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [year, setYear] = useState(ACADEMIC_YEARS[2]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestPass, setLatestPass] = useState<RegistrationRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      nextErrors.phone = 'Enter a valid mobile number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const record = onSubmitRegistration({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      department,
      year,
    });
    setLatestPass(record);
    setFullName('');
    setEmail('');
    setPhone('');
    setErrors({});
  };

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-[#050506]/84 backdrop-blur-md cursor-default"
      />

      <div className="armor-glass-chrome relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 id="register-modal-title" className="text-lg font-semibold text-[#F4F4F5]">
            Inspiria 6.0 Registration
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-2 border-b border-white/10 px-6 py-3">
          <button
            type="button"
            onClick={() => {
              setModalTab('register');
              setLatestPass(null);
            }}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
              modalTab === 'register'
                ? 'bg-[#E2AF56] text-[#070709]'
                : 'text-[#A1A1AA] hover:bg-white/[0.05] hover:text-[#F4F4F5]'
            }`}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => setModalTab('passes')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
              modalTab === 'passes'
                ? 'bg-[#E2AF56] text-[#070709]'
                : 'text-[#A1A1AA] hover:bg-white/[0.05] hover:text-[#F4F4F5]'
            }`}
          >
            Saved ({registrations.length})
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5">
          {modalTab === 'register' && !latestPass && (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="reg-name" className="block text-xs font-medium text-[#F4F4F5]">
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#070709]/80 px-3.5 text-sm text-[#F4F4F5] focus:border-[#E2AF56] focus:outline-none"
                />
                {errors.fullName && <p className="mt-1 text-xs text-[#E2AF56]">{errors.fullName}</p>}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-medium text-[#F4F4F5]">
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#070709]/80 px-3.5 text-sm text-[#F4F4F5] focus:border-[#E2AF56] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#E2AF56]">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="reg-phone" className="block text-xs font-medium text-[#F4F4F5]">
                    Phone
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#070709]/80 px-3.5 font-mono text-sm text-[#F4F4F5] tabular-nums focus:border-[#E2AF56] focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#E2AF56]">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="reg-dept" className="block text-xs font-medium text-[#F4F4F5]">
                    Branch
                  </label>
                  <select
                    id="reg-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#070709]/80 px-3 text-sm text-[#F4F4F5] focus:border-[#E2AF56] focus:outline-none"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="reg-year" className="block text-xs font-medium text-[#F4F4F5]">
                    Year
                  </label>
                  <select
                    id="reg-year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#070709]/80 px-3 text-sm text-[#F4F4F5] focus:border-[#E2AF56] focus:outline-none"
                  >
                    {ACADEMIC_YEARS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 rounded-lg border border-white/12 px-4 text-xs font-medium text-[#F4F4F5] hover:bg-white/[0.04] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-lg bg-[#E2AF56] px-6 text-xs font-semibold text-[#070709] hover:bg-[#F7D488] cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </form>
          )}

          {modalTab === 'register' && latestPass && (
            <div className="panel-enter space-y-5">
              <div className="relative overflow-hidden rounded-xl border border-[#E2AF56]/40 bg-[#070709] p-6">
                <BorderBeam />
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#E2AF56]">PASS SAVED</p>
                    <h3 className="mt-1 text-lg font-semibold text-[#F4F4F5]">
                      {latestPass.fullName}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#A1A1AA]">
                      {latestPass.department} · {latestPass.year}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-[#E2AF56] tabular-nums">
                      {latestPass.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyId(latestPass.id)}
                      aria-label="Copy pass ID"
                      className="rounded border border-white/10 p-1.5 text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
                    >
                      {copiedId === latestPass.id ? (
                        <Check className="h-3.5 w-3.5 text-[#E2AF56]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setLatestPass(null)}
                  className="h-10 rounded-lg border border-white/12 px-4 text-xs font-medium text-[#F4F4F5] cursor-pointer"
                >
                  New
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 rounded-lg bg-[#E2AF56] px-5 text-xs font-semibold text-[#070709] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}

          {modalTab === 'passes' && (
            <div className="panel-enter space-y-3">
              {registrations.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#A1A1AA]">
                  No registrations saved on this device.
                </p>
              ) : (
                registrations.map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#070709]/80 p-4"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#E2AF56] tabular-nums">{record.id}</p>
                      <p className="text-sm font-semibold text-[#F4F4F5]">{record.fullName}</p>
                      <p className="text-xs text-[#A1A1AA]">
                        {record.department} · {record.year}
                      </p>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopyId(record.id)}
                        aria-label="Copy ID"
                        className="flex h-8 w-8 items-center justify-center rounded border border-white/10 text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
                      >
                        {copiedId === record.id ? (
                          <Check className="h-3.5 w-3.5 text-[#E2AF56]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRegistration(record.id)}
                        aria-label="Delete pass"
                        className="flex h-8 w-8 items-center justify-center rounded border border-white/10 text-[#A1A1AA] hover:text-[#E2AF56] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
