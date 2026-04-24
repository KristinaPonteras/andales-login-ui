export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950 via-red-1000 to-black flex flex-col relative">

      {/* Logo */}
      <div className="p-6">
        <h1 className="absolute top-6 left-6 sm:left-10 md:left-20 lg:left-40 text-red-600 text-3xl sm:text-4xl md:text-5xl font-semibold">
          NETFLIX
        </h1>
      </div>

      {/* Divider */}
      <div className="w-full border-t border-white/20 mt-10"></div>

      {/* Center Content */}
      <div className="flex flex-1 items-start justify-center px-4 sm:px-6 md:px-8 pt-4">
        <div className="w-full max-w-md text-center">

          <div className="text-left">
            <h2 className="text-white text-[24px] sm:text-[28px] md:text-[31px] font-sans mt-4 font-bold mb-1">
              Enter your info to sign in
            </h2>

            <p className="text-gray-300 text-s sm:text-sm font-semibold mb-6">
              Or get started with a new account.
            </p>
          </div>

          <input
            type="text"
            placeholder="Email or mobile number"
            className="w-full p-4 rounded font-sans font-semibold bg-black border border-gray-600 text-white outline-none mb-4"
          />

          {/* Button + Help */}
          <div className="flex flex-col items-start w-full">
            <button className="w-full bg-red-600 hover:bg-red-700 font-bold text-white h-12 rounded">
              Continue
            </button>

            <div className="mt-11 text-gray-500 text-sm font-bold cursor-pointer">
              Get Help ⌵
            </div>
          </div>

          <p className="text-gray-600 font-semibold font-sans text-[12.9px] mt-10">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.
          </p>

        </div>
      </div>

      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-950 via-red-1000 to-black opacity-80 -z-10"></div>

    </div >
  );
}