import Header from '@/components/Header'
import Footer from '@/components/Footer'
import RegisterForm from '@/components/RegisterForm'

export const metadata = {
  title: 'Register - GreenSouq',
  description: 'Create your GreenSouq account',
}

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
              Create Account
            </h1>
            <p className="text-center text-gray-600 mb-8">
              Join GreenSouq to start shopping
            </p>

            <RegisterForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}