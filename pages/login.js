import { useState } from 'react'
import Layout from '../components/Layout'
import Button from '../components/Button'
import Card from '../components/Card'
import Link from 'next/link'
import { useAuth } from '../components/AuthContext'
import { useRouter } from 'next/router'

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'student'
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  
  const { login } = useAuth()
  const router = useRouter()
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    
    const result = await login(formData.email, formData.password, formData.userType)
    
    if (result.success) {
      setMessage('Login successful! Redirecting...')
      
      // Redirect based on user role
      setTimeout(() => {
        if (formData.userType === 'admin') {
          router.push('/admin/dashboard')
        } else {
          router.push('/school/dashboard')
        }
      }, 1000)
    } else {
      setMessage(result.message)
    }
    
    setLoading(false)
  }
  
  const clearForm = () => {
    setFormData({
      email: '',
      password: '',
      userType: 'student'
    })
    setMessage('')
  }
  
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
        <div className="max-w-md w-full space-y-8">
          <Card>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-600">Sign in to your account</p>
            </div>

            {message && (
              <div className={`p-4 rounded-lg mt-4 ${
                message.includes('successful') ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'
              }`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Login As
                </label>
                <select
                  name="userType"
                  value={formData.userType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  disabled={loading}
                >
                  <option value="student">Student</option>
                  <option value="admin">Administrator</option>
                  <option value="instructor">Instructor</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                  disabled={loading}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                  disabled={loading}
                  placeholder="Enter your password"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    disabled={loading}
                  />
                  <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>

                <a href="#" className="text-sm text-primary hover:text-blue-700">
                  Forgot password?
                </a>
              </div>

              <div>
                <Button 
                  type="submit" 
                  variant="primary" 
                  className="w-full flex items-center justify-center"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Signing In...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <Link href="/school/register" className="text-primary hover:text-blue-700 font-semibold">
                    Register here
                  </Link>
                </p>
              </div>
            </form>
          </Card>

          {/* Demo Accounts Info */}
          <Card>
            <h3 className="text-lg font-semibold mb-3">Demo Accounts</h3>
            <div className="text-sm text-gray-600 space-y-2">
              <div className="flex justify-between">
                <span>Student:</span>
                <span>student@bmm.org / password</span>
              </div>
              <div className="flex justify-between">
                <span>Admin:</span>
                <span>admin@bmm.org / password</span>
              </div>
              <div className="text-xs text-gray-500 mt-2">
                * These are placeholder accounts for testing
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  )
}