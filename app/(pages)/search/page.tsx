import Link from "next/link";

function search() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start w-full max-w-2xl">
        <h1 className="text-3xl font-bold">Search</h1>
        <div className="p-6 border border-black/8 dark:border-white/[.145] rounded-xl w-full">
          <p className="text-lg">Welcome to your search page!</p>
          <p className="text-gray-500 mt-2">More features coming soon...</p>
        </div>

        <Link href="/" className="text-blue-500 hover:underline">
          &larr; Back to Home
        </Link>
      </main>
    </div>
  );
}

export default search;
