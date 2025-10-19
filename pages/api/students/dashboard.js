import clientPromise from '../../../../lib/mongodb'
import { requireAuth } from '../../../../lib/auth'

async function handler(req, res) {
  const client = await clientPromise
  const db = client.db()
  
  try {
    // Get student profile
    const student = await db.collection('students').findOne({
      userId: new ObjectId(req.user.userId)
    })
    
    if (!student) {
      return res.status(404).json({ message: 'Student profile not found' })
    }
    
    // Get student's classes
    const classes = await db.collection('classes')
      .find({ _id: { $in: student.classes || [] } })
      .toArray()
    
    // Get recent announcements
    const announcements = await db.collection('announcements')
      .find({
        $or: [
          { category: 'school' },
          { category: 'general' }
        ]
      })
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray()
    
    res.status(200).json({
      student,
      classes,
      announcements,
      stats: {
        activeCourses: classes.length,
        completedAssignments: 0, // Placeholder
        upcomingDeadlines: 0 // Placeholder
      }
    })
    
  } catch (error) {
    console.error('Dashboard error:', error)
    res.status(500).json({ message: 'Error fetching dashboard data' })
  }
}

export default requireAuth(handler)