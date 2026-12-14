
export default function SuccessScreen({ student, onReset }) {
  const details = [
    ['Full name', `${student.firstName} ${student.lastName}`],
    ['Student ID', student.studentId],
    ['Department', student.department],
    ['Program', student.program],
    ['Academic year', student.year],
    ['Semester', student.semester],
    ['Email', student.email],
    ['Phone', student.phone],
  ]

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center py-16">
      <div className="w-full rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-10">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#c69b68]/40 bg-[#c69b68]/10 text-3xl text-[#d7aa77]">
          ✓
        </div>

        <div className="mt-7 text-center">
          <p className="text-xs tracking-[0.25em] text-[#c69b68]">
            REGISTRATION COMPLETED
          </p>

          <h2 className="mt-4 text-3xl font-semibold">
            You're all set!
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#b9aa9a]">
            Thank you, {student.firstName}. Your demonstration
            registration has been completed successfully.
          </p>
        </div>

        <div className="mt-9 rounded-xl border border-[#c69b68]/20 bg-[#c69b68]/[0.07] p-5 text-center">
          <p className="text-xs text-[#b9aa9a]">
            DEMONSTRATION REGISTRATION NUMBER
          </p>

          <p className="mt-3 text-2xl font-bold tracking-widest text-[#d7aa77]">
            {student.registrationNumber}
          </p>
        </div>

        <div className="mt-8">
          <h3 className="mb-5 text-sm font-semibold">
            Registration summary
          </h3>

          <div className="space-y-4">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col justify-between gap-1 border-b border-white/10 pb-3 text-xs sm:flex-row"
              >
                <span className="text-[#a99b8c]">{label}</span>
                <span className="font-medium text-[#f5ede3]">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onReset}
          className="mt-9 w-full rounded-xl bg-[#c69b68] px-5 py-4 text-sm font-bold text-[#25190f] transition hover:bg-[#dfb989]"
        >
          Register another student →
        </button>

        <p className="mt-5 text-center text-[10px] text-[#958678]">
          This confirmation is generated locally. No university
          database has been contacted.
        </p>
      </div>
    </div>
  )
}
