import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LoginForm from '@/components/LoginForm'
import Link from 'next/link'

export const metadata = {
  title: 'Login - GreenSouq',
  description: 'Login to your GreenSouq account',
}

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
              Welcome Back
            </h1>
            <p className="text-center text-gray-600 mb-8">
              Sign in to your account to continue
            </p>

            <LoginForm />

            <div className="mt-6 p-4 bg-green-50 rounded-lg text-center text-sm text-gray-600">
              Demo credentials: <br />
              Email: demo@example.com <br />
              Password: password123
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
//allow