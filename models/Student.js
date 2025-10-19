export const StudentSchema = {
  name: 'students',
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['userId', 'fullName', 'email', 'phone', 'program', 'status', 'createdAt'],
      properties: {
        userId: {
          bsonType: 'objectId',
          description: 'must be an objectid and is required'
        },
        fullName: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        email: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        phone: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        address: {
          bsonType: 'string'
        },
        program: {
          enum: ['certificate', 'diploma', 'leadership'],
          description: 'must be a string and is required'
        },
        status: {
          enum: ['pending', 'active', 'graduated', 'inactive'],
          description: 'must be a string and is required'
        },
        classes: {
          bsonType: 'array',
          items: {
            bsonType: 'objectId'
          }
        },
        createdAt: {
          bsonType: 'date',
          description: 'must be a date and is required'
        }
      }
    }
  }
}