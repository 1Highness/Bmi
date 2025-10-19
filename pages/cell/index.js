import Layout from '../../components/Layout'
import Card from '../../components/Card'
import Link from 'next/link'
import Button from '../../components/Button'

export default function Cell() {
  const cellGroups = [
    { area: "Ughelli Central", leader: "Bro. Johnson", members: 12, day: "Tuesday" },
    { area: "Ughelli South", leader: "Sis. Grace", members: 8, day: "Wednesday" },
    { area: "Ughelli North", leader: "Bro. David", members: 15, day: "Thursday" },
    { area: "Oteri Zone", leader: "Sis. Faith", members: 10, day: "Friday" }
  ]
  
  return (
    <Layout>
      <div className="bg-accent text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Cell Groups (Chariots)</h1>
          <p className="text-xl">Small groups, big impact</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <h2 className="text-2xl font-bold mb-6">About Cell Groups</h2>
              <p className="text-gray-600 mb-6">
                Our Cell Groups, also known as "Chariots," are small fellowship groups that meet 
                in homes across Ughelli. These groups provide intimate settings for prayer, 
                Bible study, and mutual encouragement.
              </p>
              
              <h3 className="text-xl font-bold mb-4">Benefits of Joining a Cell</h3>
              <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
                <li>Personal spiritual growth and discipleship</li>
                <li>Close fellowship and friendship</li>
                <li>Prayer support and accountability</li>
                <li>Practical application of God's Word</li>
                <li>Opportunity to use your spiritual gifts</li>
              </ul>

              <Link href="/cell/join">
                <Button variant="accent">Join a Cell Group</Button>
              </Link>
            </Card>

            <Card className="mt-8">
              <h3 className="text-xl font-bold mb-6">Available Cell Groups</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cellGroups.map((cell, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition">
                    <div className="font-bold text-lg mb-2">{cell.area}</div>
                    <div className="text-gray-600 space-y-1">
                      <div>👤 Leader: {cell.leader}</div>
                      <div>👥 Members: {cell.members}</div>
                      <div>📅 Meeting Day: {cell.day}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <h3 className="text-xl font-bold mb-4">Cell Meeting Format</h3>
              <div className="space-y-4 text-gray-600">
                <div className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  <span>Welcome & Icebreaker (15 mins)</span>
                </div>
                <div className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  <span>Worship & Praise (20 mins)</span>
                </div>
                <div className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  <span>Bible Discussion (40 mins)</span>
                </div>
                <div className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  <span>Prayer & Ministry (30 mins)</span>
                </div>
                <div className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  <span>Fellowship & Refreshments (15 mins)</span>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-bold mb-4">Testimonies</h3>
              <div className="space-y-4 text-gray-600 italic">
                <div>"My cell group has become my spiritual family. The support and prayers have transformed my life."</div>
                <div>"Through the cell meetings, I've grown deeper in my relationship with God and found true friends."</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  )
}