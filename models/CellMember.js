export const CellMemberSchema = {
  name: 'cell_members',
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'email', 'phone', 'area', 'status', 'createdAt'],
      properties: {
        name: {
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
        area: {
          enum: ['Ughelli Central', 'Ughelli South', 'Ughelli North', 'Oteri Zone'],
          description: 'must be a string and is required'
        },
        preferredDay: {
          bsonType: 'string'
        },
        experience: {
          bsonType: 'string'
        },
        status: {
          enum: ['pending', 'active', 'assigned'],
          description: 'must be a string and is required'
        },
        cellGroup: {
          bsonType: 'string'
        },
        createdAt: {
          bsonType: 'date',
          description: 'must be a date and is required'
        }
      }
    }
  }
}