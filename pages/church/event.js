import Layout from '../../components/Layout'
import Card from '../../components/Card'

export default function Events() {
  const events = [
    {
      title: "Annual Church Convention",
      date: "December 15-17, 2024",
      time: "5:00 PM Daily",
      location: "Main Auditorium",
      description: "Three days of powerful worship, teaching, and fellowship"
    },
    {
      title: "Youth Empowerment Conference",
      date: "November 25, 2024",
      time: "9:00 AM - 4:00 PM",
      location: "Church Hall",
      description: "Equipping the next generation for spiritual and career excellence"
    },
    {
      title: "Women's Prayer Retreat",
      date: "October 30, 2024",
      time: "8:00 AM - 2:00 PM",
      location: "Prayer Garden",
      description: "A time of refreshing and spiritual renewal for women"
    }
  ]

  return (
    <Layout>
      <div className="bg-secondary text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Church Events</h1>
          <p className="text-xl">Upcoming programs and activities</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <Card className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Upcoming Events</h2>
          <p className="text-gray-600">
            Join us for these special programs and experience God's presence in a powerful way.
          </p>
        </Card>

        <div className="space-y-6">
          {events.map((event, index) => (
            <Card key={index} className="hover:shadow-lg transition">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/4">
                  <div className="bg-secondary text-white text-center p-4 rounded-lg">
                    <div className="text-2xl font-bold">Event</div>
                    <div className="text-sm">{event.date.split(' ')[0]}</div>
                  </div>
                </div>
                
                <div className="md:w-3/4">
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <div className="space-y-2 text-gray-600 mb-4">
                    <div>📅 {event.date}</div>
                    <div>⏰ {event.time}</div>
                    <div>📍 {event.location}</div>
                  </div>
                  <p>{event.description}</p>
                  
                  <button className="mt-4 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Add to Calendar
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Card>
            <h3 className="text-xl font-bold mb-4">Stay Updated</h3>
            <p className="text-gray-600 mb-4">
              Subscribe to our newsletter to get updates about upcoming events.
            </p>
            <div className="flex gap-4 justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="bg-accent text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
                Subscribe
              </button>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  )
}