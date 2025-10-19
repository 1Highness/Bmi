import clientPromise from '../../../../lib/mongodb'
import { hashPassword } from '../../../../lib/auth'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }
  
  try {
    const { fullName, email, phone, program, address, password } = req.body
    
    // Validation
    if (!fullName || !email || !phone || !program || !password) {
      return res.status(400).json({ message: 'All fields are required' })
    }
    
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }
    
    const client = await clientPromise
    const db = client.db()
    
    // Check if user already exists
    const existingUser = await db.collection('users').findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' })
    }
    
    // Hash password and create user
    const hashedPassword = await hashPassword(password)
    
    // Start a session for transaction
    const session = client.startSession()
    
    try {
      session.startTransaction()
      
      // Create user account
      const userResult = await db.collection('users').insertOne({
        email,
        password: hashedPassword,
        role: 'student',
        createdAt: new Date(),
        lastLogin: null
      }, { session })
      
      // Create student profile
      await db.collection('students').insertOne({
        userId: userResult.insertedId,
        fullName,
        email,
        phone,
        address: address || '',
        program,
        status: 'pending',
        classes: [],
        createdAt: new Date()
      }, { session })
      
      await session.commitTransaction()
      
      res.status(201).json({
        message: 'Registration successful! Your account is pending approval.',
        success: true
      })
      
    } catch (error) {
      await session.abortTransaction()
      throw error
    } finally {
      await session.endSession()
    }
    
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}