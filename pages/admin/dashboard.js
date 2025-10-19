import { useState, useEffect } from 'react'
import Layout from '../../components/Layout'
import Card from '../../components/Card'
import ProtectedRoute from '../../components/ProtectedRoute'
import { useAuth } from '../../components/AuthContext'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    pendingRegistrations: 0,
    totalClasses: 0,
    cellMembers: 0
  })
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetchAdminStats()
  }, [])
  
  const fetchAdminStats = async () => {
    try {
      // Simulate API call - replace with actual endpoints
      setTimeout(() => {
        setStats({
          totalStudents: 45,
          pendingRegistrations: 12,
          totalClasses: 8,
          cellMembers: 67
        })
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Error fetching admin stats:', error)
      setLoading(false)
    }
  }
  
  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div>Loading admin dashboard...</div>
        </div>
      </Layout>
    )
  }
  
  return (
    <ProtectedRoute requiredRole="admin">
      <Layout>
        <div className="bg-secondary text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-xl">Manage Bible School Operations</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">{stats.totalStudents}</div>
              <div className="text-gray-600">Total Students</div>
            </Card>
            
            <Card className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">{stats.pendingRegistrations}</div>
              <div className="text-gray-600">Pending Registrations</div>
            </Card>
            
            <Card className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">{stats.totalClasses}</div>
              <div className="text-gray-600">Active Classes</div>
            </Card>
            
            <Card className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{stats.cellMembers}</div>
              <div className="text-gray-600">Cell Members</div>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <button className="p-4 border rounded-lg hover:bg-gray-50 text-left transition">
                <div className="font-semibold">Manage Students</div>
                <div className="text-sm text-gray-600">Approve registrations and manage student accounts</div>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 text-left transition">
                <div className="font-semibold">Create Announcement</div>
                <div className="text-sm text-gray-600">Post new announcements to students</div>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 text-left transition">
                <div className="font-semibold">Manage Classes</div>
                <div className="text-sm text-gray-600">Add new classes and assign instructors</div>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 text-left transition">
                <div className="font-semibold">Cell Groups</div>
                <div className="text-sm text-gray-600">Manage cell members and groups</div>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 text-left transition">
                <div className="font-semibold">Reports</div>
                <div className="text-sm text-gray-600">View reports and analytics</div>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 text-left transition">
                <div className="font-semibold">System Settings</div>
                <div className="text-sm text-gray-600">Configure system preferences</div>
              </button>
            </div>
          </Card>
        </div>
      </Layout>
    </ProtectedRoute>
  )
}