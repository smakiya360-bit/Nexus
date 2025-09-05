import ServiceCard from '../components/ServiceCard'
import StatsPanel from '../components/StatsPanel'

export default function Home() {
  const services = [
    { name: 'Payments', icon: '💸' },
    { name: 'Travel', icon: '🚆' },
    { name: 'Food', icon: '🍔' },
    { name: 'Hotels', icon: '🏨' },
    { name: 'Utilities', icon: '💡' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-4 text-white transition-all duration-500 ease-in-out">
      <h1 className="text-2xl font-bold mb-4 animate-fade-in">Welcome to SuperApp 🇮🇳</h1>
      <StatsPanel />
      <div className="grid grid-cols-2 gap-4 mt-4">
        {services.map((service) => (
          <ServiceCard key={service.name} name={service.name} icon={service.icon} />
        ))}
      </div>
      <footer className="fixed bottom-0 left-0 right-0 bg-white text-black py-2 flex justify-around shadow-md">
        <button className="hover:scale-110 transition-transform">🏠 Home</button>
        <button className="hover:scale-110 transition-transform">🔍 Search</button>
        <button className="hover:scale-110 transition-transform">👤 Profile</button>
      </footer>
    </div>
  )
}