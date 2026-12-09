import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-20 text-center">
      <p className="text-blue-600 font-medium mb-2">Hi, I'm</p>
      <h1 className="text-4xl sm:text-5xl font-bold mb-4">Muhammad Kaif</h1>
      <h2 className="text-xl sm:text-2xl text-gray-600 mb-6">
        AI Student & Developer
      </h2>
      <p className="max-w-xl mx-auto text-gray-600 mb-8">
        Machine learning aur web development par kaam karta hoon. Yahan
        meri projects aur skills dekhein.
      </p>
      <div className="flex justify-center gap-4">
        <Link
          to="/projects"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          View Projects
        </Link>
        <Link
          to="/contact"
          className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50"
        >
          Hire Me
        </Link>
      </div>
    </section>
  )
}