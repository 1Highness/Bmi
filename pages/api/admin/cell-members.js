import clientPromise from '../../../../lib/mongodb'
import { requireAuth, requireRole } from '../../../../lib/auth'

async function handler(req, res) {
  const client = await clientPromise
  const db = client.db()

  switch (req.method) {
    case 'GET':
      try {
        const cellMembers = await db.collection('cell_members')
          .find({})
          .sort({ createdAt: -1 })
          .toArray()
        
        res.status(200).json(cellMembers)
      } catch (error) {
        res.status(500).json({ message: 'Error fetching cell members' })
      }
      break

    case 'PUT':
      try {
        const { id, status, cellGroup } = req.body

        if (!id) {
          return res.status(400).json({ message: 'Member ID is required' })
        }

        const updateData = { updatedAt: new Date() }
        if (status) updateData.status = status
        if (cellGroup) updateData.cellGroup = cellGroup

        const result = await db.collection('cell_members').updateOne(
          { _id: new ObjectId(id) },
          { $set: updateData }
        )

        if (result.matchedCount === 0) {
          return res.status(404).json({ message: 'Cell member not found' })
        }

        res.status(200).json({ message: 'Cell member updated successfully' })
      } catch (error) {
        res.status(500).json({ message: 'Error updating cell member' })
      }
      break

    default:
      res.status(405).json({ message: 'Method not allowed' })
  }
}

export default requireAuth(requireRole('admin')(handler))