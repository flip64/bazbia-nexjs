import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-6 text-center text-orange-500">
        فروشگاه بازبیا
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* نمونه کارت محصول */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="w-full h-48 relative">
            <Image src="/coin.jpg" alt="سکه کلکسیونی" fill className="object-cover rounded-lg" />
          </div>
          <h2 className="text-xl font-bold mt-2">سکه کلکسیونی</h2>
          <p className="text-gray-600 mt-1">ارزش نوستالژیک بالا</p>
          <button className="bg-orange-500 text-white px-4 py-2 rounded mt-2 hover:bg-orange-600 w-full">
            خرید
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="w-full h-48 relative">
            <Image src="/coin2.jpg" alt="سکه نادر" fill className="object-cover rounded-lg" />
          </div>
          <h2 className="text-xl font-bold mt-2">سکه نادر</h2>
          <p className="text-gray-600 mt-1">کلکسیون کمیاب</p>
          <button className="bg-orange-500 text-white px-4 py-2 rounded mt-2 hover:bg-orange-600 w-full">
            خرید
          </button>
        </div>
      </div>
    </main>
  );
}
