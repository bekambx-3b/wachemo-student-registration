
import { useState } from 'react'
import Header from './components/Header.jsx'
import RegistrationForm from './components/RegistrationForm.jsx'
import SuccessScreen from './components/SuccessScreen.jsx'

export default function App() {
  const [theme, setTheme] = useState('brown')
  const [registeredStudent, setRegisteredStudent] = useState(null)

  const isBrown = theme === 'brown'

  const handleRegistration = (student) => {
    setRegisteredStudent(student)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetRegistration = () => {
    setRegisteredStudent(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main
      className={`min-h-screen transition-colors duration-500 ${
        isBrown
          ? 'bg-[#241910] text-[#f5ede3]'
          : 'bg-[#111214] text-[#f5f2ee]'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Header
          theme={theme}
          onThemeChange={() =>
            setTheme(isBrown ? 'black' : 'brown')
          }
        />

        {registeredStudent ? (
          <SuccessScreen
            student={registeredStudent}
            onReset={resetRegistration}
          />
        ) : (
          <RegistrationForm
            onRegister={handleRegistration}
          />
        )}

        <footer className="mt-16 border-t border-white/10 py-7 text-center">
          <p className="text-xs text-[#a99b8c]">
            Wachemo University · Student Registration Portal
          </p>
          <p className="mt-2 text-[10px] text-[#89796b]">
            Frontend demonstration · Built with React & Tailwind CSS
          </p>
        </footer>
      </div>
    </main>
  )
}
