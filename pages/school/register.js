import { useState } from 'react'
import Layout from '../../components/Layout'
import Button from '../../components/Button'
import Card from '../../components/Card'
import { useRouter } from 'next/router'

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: '',
    address: '',
    password: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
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
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match')
      setLoading(false)
      return
    }
    
    if (formData.password.length < 6) {
      setMessage('Password must be at least 6 characters')
      setLoading(false)
      return
    }
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      
      if (response.ok) {
        setMessage('Registration successful! Your account is pending approval.')
        // Clear form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          program: '',
          address: '',
          password: '',
          confirmPassword: ''
        })
        // Redirect to login after 2 seconds
        setTimeout(() => {
          router.push('/login')
        }, 2000)
      } else {
        setMessage(data.message || 'Registration failed')
      }
    } catch (error) {
      console.error('Registration error:', error)
      setMessage('Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const clearForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      program: '',
      address: '',
      password: '',
      confirmPassword: ''
    })
    setMessage('')
  }
  
  return (
    <Layout>
      <div className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">School Registration</h1>
          <p className="text-xl">Join our Bible School program today</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <Card>
          <h2 className="text-2xl font-bold mb-6">Registration Form</h2>
          
          {message && (
            <div className={`p-4 rounded-lg mb-6 ${
              message.includes('successful') ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'
            }`}>
              {message}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Program of Interest *
                </label>
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                  disabled={loading}
                >
                  <option value="">Select a program</option>
                  <option value="certificate">Certificate in Biblical Studies</option>
                  <option value="diploma">Diploma in Theology</option>
                  <option value="leadership">Leadership Training</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                  minLength="6"
                  disabled={loading}
                  placeholder="At least 6 characters"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Residential Address
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={loading}
                placeholder="Enter your complete address"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="agree"
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                required
                disabled={loading}
              />
              <label htmlFor="agree" className="ml-2 block text-sm text-gray-700">
                I agree to the terms and conditions of the Bible School
              </label>
            </div>

            <div className="flex gap-4">
              <Button 
                type="submit" 
                variant="primary"
                disabled={loading}
                className="flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  'Submit Registration'
                )}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={clearForm}
                disabled={loading}
              >
                Clear Form
              </Button>
            </div>

            <div className="text-center text-sm text-gray-500 mt-4">
              <p>Already have an account? <a href="/login" className="text-primary hover:underline">Login here</a></p>
            </div>
          </form>
        </Card>

        {/* Information Card */}
        <Card className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Registration Process</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>✓ Fill out the registration form with accurate information</p>
            <p>✓ Your account will be reviewed by administration</p>
            <p>✓ You'll receive an email confirmation once approved</p>
            <p>✓ After approval, you can login to access your student dashboard</p>
          </div>
        </Card>
      </div>
    </Layout>
  )
}