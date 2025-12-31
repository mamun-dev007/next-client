import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-red-600">403</h1>
      <h2 className="text-2xl mt-2">Access Forbidden</h2>

      <p className="mt-4 text-gray-600">
        You don’t have permission to access this page.
      </p>

      <Link
        href="/"
        className="mt-6 inline-block rounded bg-black px-6 py-2 text-white"
      >
        Go Home
      </Link>
    </div>
  )
}
