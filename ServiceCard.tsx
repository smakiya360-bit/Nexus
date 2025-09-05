export default function ServiceCard({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-4 flex flex-col items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out">
      <div className="text-3xl mb-2 animate-bounce">{icon}</div>
      <div className="text-sm font-semibold">{name}</div>
    </div>
  )
}