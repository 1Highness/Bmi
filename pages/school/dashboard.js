import { useState, useEffect } from 'react'
import Layout from '../../components/Layout'
import Card from '../../components/Card'
import Button from '../../components/Button'
import ProtectedRoute from '../../components/ProtectedRoute'
import { useAuth } from '../../components/AuthContext'
import { useRouter } from 'next/router'

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user, logout } = useAuth()
  const router = useRouter()
  
  useEffect(() => {
    fetchDashboardData()
  }, [])
  
  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('bmm-token')
      const response = await fetch('/api/students/dashboard', {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setDashboardData(data)
      } else if (response.status === 401) {
        // Token expired or invalid
        logout()
        router.push('/login')
      } else {
        setError('Failed to load dashboard data')
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const handleLogout = () => {
    logout()
    router.push('/')
  }
  
  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
      </Layout>
    )
  }
  
  if (error) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <Card className="text-center">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Error Loading Dashboard</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={fetchDashboardData} variant="primary">
              Try Again
            </Button>
          </Card>
        </div>
      </Layout>
    )
  }
  
  return (
    <ProtectedRoute requiredRole="student">
      <Layout>
        {/* Header Section */}
        <div className="bg-primary text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h1 className="text-4xl font-bold mb-2">Student Dashboard</h1>
                <p className="text-xl">
                  Welcome back, {dashboardData?.student?.fullName || 'Student'}!
                </p>
                <p className="text-blue-200 mt-1">
                  {dashboardData?.student?.program ? 
                    `Program: ${dashboardData.student.program.charAt(0).toUpperCase() + dashboardData.student.program.slice(1)}` : 
                    'Bible School Student'
                  }
                </p>
              </div>
              <div className="mt-4 md:mt-0 flex gap-3">
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-primary"
                  onClick={() => router.push('/school')}
                >
                  School Info
                </Button>
                <Button 
                  variant="secondary" 
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="text-center hover:shadow-lg transition duration-200">
              <div className="text-3xl font-bold text-primary mb-2">
                {dashboardData?.stats?.activeCourses || dashboardData?.classes?.length || 0}
              </div>
              <div className="text-gray-600 font-medium">Active Courses</div>
              <div className="text-xs text-gray-500 mt-1">Currently enrolled</div>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition duration-200">
              <div className="text-3xl font-bold text-accent mb-2">
                {dashboardData?.stats?.completedAssignments || 0}
              </div>
              <div className="text-gray-600 font-medium">Completed</div>
              <div className="text-xs text-gray-500 mt-1">Assignments done</div>
            </Card>
            
            <Card className="text-center hover:shadow-lg transition duration-200">
              <div className="text-3xl font-bold text-secondary mb-2">
                {dashboardData?.stats?.upcomingDeadlines || 0}
              </div>
              <div className="text-gray-600 font-medium">Upcoming</div>
              <div className="text-xs text-gray-500 mt-1">Deadlines ahead</div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* My Courses Section */}
            <Card className="hover:shadow-lg transition duration-200">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">My Courses</h2>
                <span className="bg-primary text-white text-sm px-3 py-1 rounded-full">
                  {dashboardData?.classes?.length || 0} enrolled
                </span>
              </div>
              
              <div className="space-y-4">
                {dashboardData?.classes?.map((course, index) => (
                  <div 
                    key={course._id || index} 
                    className="p-4 border border-gray-200 rounded-lg hover:border-primary transition duration-200 hover:bg-blue-50"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold text-lg text-gray-900">{course.name}</div>
                        <div className="text-sm text-gray-600 mt-1">Code: {course.code}</div>
                        <div className="text-sm text-gray-600">Instructor: {course.instructor}</div>
                        <div className="text-sm text-gray-600">Schedule: {course.schedule}</div>
                      </div>
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                        Active
                      </span>
                    </div>
                    {course.description && (
                      <p className="text-sm text-gray-500 mt-2">{course.description}</p>
                    )}
                  </div>
                ))}
                
                {(!dashboardData?.classes || dashboardData.classes.length === 0) && (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-4">📚</div>
                    <div className="text-gray-500 mb-2">No courses enrolled yet</div>
                    <Button 
                      variant="outline" 
                      onClick={() => router.push('/school')}
                    >
                      Browse Courses
                    </Button>
                  </div>
                )}
              </div>
            </Card>

            {/* Recent Announcements Section */}
            <Card className="hover:shadow-lg transition duration-200">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Recent Announcements</h2>
                <span className="bg-secondary text-white text-sm px-3 py-1 rounded-full">
                  {dashboardData?.announcements?.length || 0} new
                </span>
              </div>
              
              <div className="space-y-4">
                {dashboardData?.announcements?.map((announcement, index) => (
                  <div 
                    key={announcement._id || index}
                    className="p-4 border-l-4 border-primary bg-blue-50 rounded-r-lg hover:bg-blue-100 transition duration-200"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-semibold text-gray-900">{announcement.title}</div>
                      {announcement.priority === 'high' && (
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">Important</span>
                      )}
                    </div>
                    <div className="text-sm text-gray-700 mb-2">{announcement.content}</div>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>By: {announcement.author}</span>
                      <span>{new Date(announcement.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}</span>
                    </div>
                  </div>
                ))}
                
                {(!dashboardData?.announcements || dashboardData.announcements.length === 0) && (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-4">📢</div>
                    <div className="text-gray-500">No announcements yet</div>
                    <div className="text-sm text-gray-400 mt-1">Check back later for updates</div>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button 
                className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-blue-50 transition duration-200 text-left group"
                onClick={() => router.push('/school')}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition duration-200">📖</div>
                <div className="font-semibold text-gray-900">Course Materials</div>
                <div className="text-sm text-gray-600 mt-1">Access study resources</div>
              </button>
              
              <button 
                className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-blue-50 transition duration-200 text-left group"
                onClick={() => router.push('/church')}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition duration-200">⛪</div>
                <div className="font-semibold text-gray-900">Church Services</div>
                <div className="text-sm text-gray-600 mt-1">View service times</div>
              </button>
              
              <button 
                className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-blue-50 transition duration-200 text-left group"
                onClick={() => router.push('/cell')}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition duration-200">👥</div>
                <div className="font-semibold text-gray-900">Cell Groups</div>
                <div className="text-sm text-gray-600 mt-1">Join fellowship</div>
              </button>
              
              <button 
                className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-blue-50 transition duration-200 text-left group"
                onClick={() => window.print()}
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition duration-200">🖨️</div>
                <div className="font-semibold text-gray-900">Print Schedule</div>
                <div className="text-sm text-gray-600 mt-1">Save your timetable</div>
              </button>
            </div>
          </Card>
        </div>
      </Layout>
    </ProtectedRoute>
  )
}