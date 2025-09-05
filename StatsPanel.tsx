export default function StatsPanel() {
  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-4 shadow-md animate-slide-up">
      <h2 className="text-lg font-semibold mb-2">Your Stats</h2>
      <div className="flex justify-between text-sm">
        <div>
          <p>Transactions</p>
          <p className="font-bold">₹12,340</p>
        </div>
        <div>
          <p>Savings</p>
          <p className="font-bold">₹2,150</p>
        </div>
        <div>
          <p>Bookings</p>
          <p className="font-bold">8</p>
        </div>
      </div>
    </div>
  )
}