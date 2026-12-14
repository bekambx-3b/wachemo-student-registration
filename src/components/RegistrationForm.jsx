
import { useState } from 'react'

const initialForm = {
  firstName: '',
  lastName: '',
  gender: '',
  dateOfBirth: '',
  email: '',
  phone: '',
  studentId: '',
  department: '',
  program: '',
  year: '',
  semester: '',
  password: '',
  confirmPassword: '',
}

function FormSection({ number, title, description, children }) {
  return (
    <section className="space-y-5">
      <div className="flex items-start gap-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#c69b68]/40 bg-[#c69b68]/10 text-xs font-bold text-[#d7aa77]">
          {number}
        </div>

        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-xs text-[#a99b8c]">
            {description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {children}
      </div>
    </section>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="field-label">{label}</label>
      {children}
    </div>
  )
}

function Input({ label, name, value, onChange, ...props }) {
  return (
    <Field label={label}>
      <input
        className="form-field"
        name={name}
        value={value}
        onChange={onChange}
        {...props}
      />
    </Field>
  )
}

function Select({ label, name, value, onChange, children }) {
  return (
    <Field label={label}>
      <select
        className="form-field"
        name={name}
        value={value}
        onChange={onChange}
        required
      >
        <option value="">Select {label.toLowerCase()}</option>
        {children}
      </select>
    </Field>
  )
}

export default function RegistrationForm({ onRegister }) {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))

    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (form.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Your passwords do not match.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (!/^\+?[0-9\s-]{9,16}$/.test(form.phone)) {
      setError('Please enter a valid phone number.')
      return
    }

    onRegister({
      ...form,
      registrationNumber: `WU-${Date.now().toString().slice(-8)}`,
    })
  }

  const input = (label, name, props = {}) => (
    <Input
      label={label}
      name={name}
      value={form[name]}
      onChange={handleChange}
      required
      {...props}
    />
  )

  return (
    <div className="grid grid-cols-1 items-start gap-12 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-20">

      {/* LEFT SIDE */}
      <aside className="lg:sticky lg:top-16">
        <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-[#c69b68]">
          ADMISSIONS / 2026
        </p>

        <h2 className="max-w-lg text-4xl font-light leading-tight tracking-tight sm:text-5xl">
          Your next chapter
          <span className="mt-2 block font-semibold text-[#d5a875]">
            starts here.
          </span>
        </h2>

        <p className="mt-6 max-w-md text-sm leading-7 text-[#b9aa9a]">
          Take the first step towards your academic journey.
          Complete your registration information below and
          begin building your future at Wachemo University.
        </p>

        <div className="mt-12 border-l border-[#c69b68]/50 pl-5">
          <p className="text-xs tracking-widest text-[#c69b68]">
            REGISTRATION PROCESS
          </p>
          <div className="mt-5 space-y-5">
            {[
              ['01', 'Personal details'],
              ['02', 'Academic information'],
              ['03', 'Contact information'],
              ['04', 'Account security'],
            ].map(([number, title]) => (
              <div key={number} className="flex items-center gap-4">
                <span className="text-xs text-[#c69b68]">
                  {number}
                </span>
                <span className="text-sm text-[#c5b5a4]">
                  {title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:block">
          <p className="text-xs text-[#c69b68]">
            ACADEMIC EXCELLENCE
          </p>
          <p className="mt-3 text-sm leading-6 text-[#c5b5a4]">
            Learn. Discover. Innovate. Make your university
            experience count.
          </p>
        </div>
      </aside>

      {/* RIGHT SIDE */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-2xl sm:p-8 lg:p-10">

        <div className="mb-9">
          <p className="text-xs tracking-[0.2em] text-[#c69b68]">
            NEW STUDENT
          </p>
          <h2 className="mt-3 text-2xl font-semibold">
            Registration form
          </h2>
          <p className="mt-2 text-xs text-[#a99b8c]">
            Please complete all required fields.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">

          <FormSection
            number="01"
            title="Personal information"
            description="Tell us a little about yourself."
          >
            {input('First name', 'firstName', {
              placeholder: 'Enter first name',
            })}

            {input('Last name', 'lastName', {
              placeholder: 'Enter last name',
            })}

            <Select
              label="Gender"
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </Select>

            {input('Date of birth', 'dateOfBirth', {
              type: 'date',
            })}
          </FormSection>

          <div className="section-line" />

          <FormSection
            number="02"
            title="Academic information"
            description="Choose your academic program and level."
          >
            {input('Student ID', 'studentId', {
              placeholder: 'Enter student ID',
            })}

            <Select
              label="Department"
              name="department"
              value={form.department}
              onChange={handleChange}
            >
              <option value="Software Engineering">Software Engineering</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Information Systems">Information Systems</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
              <option value="Civil Engineering">Civil Engineering</option>
              <option value="Business Management">Business Management</option>
              <option value="Accounting">Accounting</option>
              <option value="Economics">Economics</option>
            </Select>

            <Select
              label="Program"
              name="program"
              value={form.program}
              onChange={handleChange}
            >
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate</option>
            </Select>

            <Select
              label="Academic year"
              name="year"
              value={form.year}
              onChange={handleChange}
            >
              <option value="Year 1">Year 1</option>
              <option value="Year 2">Year 2</option>
              <option value="Year 3">Year 3</option>
              <option value="Year 4">Year 4</option>
              <option value="Year 5">Year 5</option>
            </Select>

            <Select
              label="Semester"
              name="semester"
              value={form.semester}
              onChange={handleChange}
            >
              <option value="Semester 1">Semester 1</option>
              <option value="Semester 2">Semester 2</option>
            </Select>
          </FormSection>

          <div className="section-line" />

          <FormSection
            number="03"
            title="Contact information"
            description="How can the university reach you?"
          >
            {input('Email address', 'email', {
              type: 'email',
              placeholder: 'example@email.com',
            })}

            {input('Phone number', 'phone', {
              type: 'tel',
              placeholder: '+251 9XX XXX XXX',
            })}
          </FormSection>

          <div className="section-line" />

          <FormSection
            number="04"
            title="Account security"
            description="Create your registration password."
          >
            {input('Password', 'password', {
              type: 'password',
              placeholder: 'Minimum 8 characters',
              minLength: 8,
              autoComplete: 'new-password',
            })}

            {input('Confirm password', 'confirmPassword', {
              type: 'password',
              placeholder: 'Repeat your password',
              autoComplete: 'new-password',
            })}
          </FormSection>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-400/30 bg-red-400/10 p-3 text-xs text-red-300"
            >
              {error}
            </div>
          )}

          <div className="space-y-5">
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#b9aa9a]">
              <input
                type="checkbox"
                required
                className="mt-1 accent-[#c69b68]"
              />
              I confirm that the information provided is accurate
              and complete.
            </label>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#c69b68] px-5 py-4 text-sm font-bold text-[#25190f] transition hover:bg-[#dfb989] active:scale-[0.99]"
            >
              Complete registration
              <span>→</span>
            </button>

            <p className="text-center text-[10px] leading-5 text-[#958678]">
              Demonstration only. Your information is processed
              locally in this browser session.
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
