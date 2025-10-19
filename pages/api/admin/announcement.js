import clientPromise from '../../../../lib/mongodb'
import { requireAuth, requireRole } from '../../../../lib/auth'

async function handler(req, res) {
  const client = await clientPromise
  const db = client.db()

  switch (req.method) {
    case 'GET':
      try {
        const announcements = await db.collection('announcements')
          .find({})
          .sort({ createdAt: -1 })
          .toArray()
        
        res.status(200).json(announcements)
      } catch (error) {
        res.status(500).json({ message: 'Error fetching announcements' })
      }
      break

    case 'POST':
      try {
        const { title, content, category, priority } = req.body

        if (!title || !content) {
          return res.status(400).json({ message: 'Title and content are required' })
        }

        const announcement = {
          title,
          content,
          author: req.user.userId,
          category: category || 'general',
          priority: priority || 'medium',
          createdAt: new Date(),
          updatedAt: new Date()
        }

        const result = await db.collection('announcements').insertOne(announcement)
        res.status(201).json({ ...announcement, _id: result.insertedId })
      } catch (error) {
        res.status(500).json({ message: 'Error creating announcement' })
      }
      break

    case 'PUT':
      try {
        const { id, title, content, category, priority } = req.body

        if (!id || !title || !content) {
          return res.status(400).json({ message: 'ID, title and content are required' })
        }

        const result = await db.collection('announcements').updateOne(
          { _id: new ObjectId(id) },
          { 
            $set: { 
              title, 
              content, 
              category, 
              priority,
              updatedAt: new Date() 
            } 
          }
        )

        if (result.matchedCount === 0) {
          return res.status(404).json({ message: 'Announcement not found' })
        }

        res.status(200).json({ message: 'Announcement updated successfully' })
      } catch (error) {
        res.status(500).json({ message: 'Error updating announcement' })
      }
      break

    case 'DELETE':
      try {
        const { id } = req.body

        if (!id) {
          return res.status(400).json({ message: 'Announcement ID is required' })
        }

        const result = await db.collection('announcements').deleteOne({ _id: new ObjectId(id) })

        if (result.deletedCount === 0) {
          return res.status(404).json({ message: 'Announcement not found' })
        }

        res.status(200).json({ message: 'Announcement deleted successfully' })
      } catch (error) {
        res.status(500).json({ message: 'Error deleting announcement' })
      }
      break

    default:
      res.status(405).json({ message: 'Method not allowed' })
  }
}

export default requireAuth(requireRole('admin')(handler))