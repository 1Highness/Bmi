export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">BMM Bible School</h3>
            <p className="text-gray-300">
              Believer's Manhaniam Ministries, Ughelli<br />
              Delta State, Nigeria
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-gray-300">
              <p>School Registration</p>
              <p>Church Events</p>
              <p>Join a Cell</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p>Email: info@bmmughelli.org</p>
              <p>Phone: +234 XXX XXX XXXX</p>
              <div className="flex space-x-4 mt-4">
                <span>Facebook</span>
                <span>Instagram</span>
                <span>YouTube</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-300">
          <p>&copy; 2024 Believer's Manhaniam Ministries. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}