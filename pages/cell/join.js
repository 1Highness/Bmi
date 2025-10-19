import { useState } from 'react'
import Layout from '../../components/Layout'
import Button from '../../components/Button'
import Card from '../../components/Card'

export default function JoinCell() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    area: '',
    preferredDay: '',
    experience: ''
  })
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Cell group application submitted! Our cell coordinator will contact you soon.')
    // Form submission logic will be added in backend phase
  }
  
  const areas = ['Ughelli Central', 'Ughelli South', 'Ughelli North', 'Oteri Zone', 'No Preference']
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'No Preference']
  
  return (
    <Layout>
      <div className="bg-accent text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Join a Cell Group</h1>
          <p className="text-xl">Find your spiritual family</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <Card>
          <h2 className="text-2xl font-bold mb-6">Cell Group Application</h2>
          <p className="text-gray-600 mb-8">
            Fill out this form to join one of our cell groups. Our cell coordinator will 
            contact you with details about a group in your area that matches your preferences.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  required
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  required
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Area *
                </label>
                <select
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                >
                  <option value="">Select your area</option>
                  {areas.map((area, index) => (
                    <option key={index} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Meeting Day *
                </label>
                <select
                  name="preferredDay"
                  value={formData.preferredDay}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                >
                  <option value="">Select preferred day</option>
                  {days.map((day, index) => (
                    <option key={index} value={day}>{day}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Previous Cell Group Experience
                </label>
                <textarea
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Tell us about any previous small group experience (optional)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="commitment"
                className="h-4 w-4 text-accent focus:ring-accent border-gray-300 rounded"
                required
              />
              <label htmlFor="commitment" className="ml-2 block text-sm text-gray-700">
                I commit to regularly attending cell group meetings and participating actively
              </label>
            </div>

            <div className="flex gap-4">
              <Button type="submit" variant="accent">
                Submit Application
              </Button>
              <Button type="button" variant="outline">
                Clear Form
              </Button>
            </div>
          </form>
        </Card>

        <Card className="mt-8">
          <h3 className="text-xl font-bold mb-4">What Happens Next?</h3>
          <div className="space-y-4 text-gray-600">
            <div className="flex items-start">
              <div className="bg-accent text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-1">1</div>
              <div>Our cell coordinator will review your application within 48 hours</div>
            </div>
            <div className="flex items-start">
              <div className="bg-accent text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-1">2</div>
              <div>You'll receive a phone call to discuss your preferences and answer any questions</div>
            </div>
            <div className="flex items-start">
              <div className="bg-accent text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-1">3</div>
              <div>We'll match you with a suitable cell group in your area</div>
            </div>
            <div className="flex items-start">
              <div className="bg-accent text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-1">4</div>
              <div>The cell leader will contact you with meeting details and welcome you to the group</div>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  )
}