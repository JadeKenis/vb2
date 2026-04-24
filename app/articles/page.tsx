"use client";

export default function AboutPage() {
  return (
  <div className="max-w-4xl mx-auto space-y-2 bg-gray-100 min-h-screen p-6">
    <div className="mt-2">
    </div>
      <h1 className="text-3xl font-bold">Articles</h1>
      <div className="grid grid-cols-1 gap-4 mt-8">
        {/* Card 1 */}
          <a href="/page1" className="block">
            <div className="flex items-center justify-between bg-gray-200 p-3 rounded-lg hover:bg-gray-300 transition cursor-pointer h-full">
    
              <div className="max-w-[70%] h-40 flex flex-col justify-center m-4">
                <p className="text-lg font-semibold text-gray-900">
                  Article 1
                </p>

                <p className="text-sm text-gray-800 leading-tight">
                  Leidt AI-slop tot de dood van sociale media?
                </p>
              </div>

              <img
                src="/ai-pic.png"
                alt="Artikel 1"
                className="max-w-[40%] h-50 object-cover rounded"
              />
            </div>
          </a>

        {/* Card 2 */}
          <a href="/page2" className="block">
            <div className="flex items-center justify-between bg-gray-200 p-3 rounded-lg hover:bg-gray-300 transition cursor-pointer h-full">
    
              <div className="max-w-[70%] h-40 flex flex-col justify-center m-4">
                <p className="text-lg font-semibold text-gray-900">
                  Article 2
                </p>

                <p className="text-sm text-gray-800 leading-tight">
                  Vibecoding: zo maak je in enkele minuten je eigen games, websites en apps met AI
                </p>
              </div>

              <img
                src="/image1.png"
                alt="Artikel 2"
                className="max-w-[40%] h-50 object-cover rounded"
              />
            </div>
          </a>

        {/* Card 3 */}
          <a href="/page3" className="block">
            <div className="flex items-center justify-between bg-gray-200 p-3 rounded-lg hover:bg-gray-300 transition cursor-pointer h-full">
    
              <div className="max-w-[70%] h-40 flex flex-col justify-center m-4">
                <p className="text-lg font-semibold text-gray-900">
                  Article 3
                </p>

                <p className="text-sm text-gray-800 leading-tight">
                  Was het verzet van Dario Amodei tegen minister Hegseth het “Ik ben Spartacus!” moment van Silicon Valley?
                </p>
              </div>

              <img
                src="/image2.png"
                alt="Artikel 3"
                className="max-w-[40%] h-50 object-cover rounded"
              />
            </div>
          </a>
  </div>
<div className="flex space-x-2">
</div>
<div className="flex items-center justify-between border-t pt-4">
  <div className="flex items-center space-x-3">
    <img
      src="/author.jpg"
      alt="Dominique Deckmyn"
      className="w-10 h-10 rounded-full"
    />
    <div>
      <p className="font-semibold">Dominique Deckmyn</p>
    </div>
  </div>
  <div className="flex space-x-1">

    {/* Share */}
    <button
      onClick={() => {
        navigator.clipboard.writeText(window.location.href);
        alert("Link gekopieerd!");
      }}
      className="border px-3 py-1 rounded flex items-center space-x-2 hover:bg-gray-200 transition"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 12v.01M12 4v.01M20 12v.01M12 20v.01M8 12a4 4 0 018 0 4 4 0 01-8 0z"
        />
      </svg>
      <span>Delen</span>
    </button>
  </div>
</div>
    </div>
  );
}