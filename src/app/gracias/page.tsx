import BrochaLogo from "@/components/BrochaLogo";

export default function GraciasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="px-6 py-5">
        <BrochaLogo />
      </header>

      {/* Content */}
      <main className="flex flex-col items-center px-4 pt-12">
        {/* Checkmark icon */}
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
          style={{ backgroundColor: "#7B42CC" }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path
              d="M7 16.5l6.5 6.5 11.5-13"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Message */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">
          ¡Ya estás en nuestra lista de espera!
        </h1>
        <p className="text-sm text-gray-500 text-center mb-10">
          Serás notificado una vez puedas ingresar a BROCHA
        </p>

        {/* Video placeholder */}
        <div
          className="w-full max-w-[480px] rounded-lg overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: "#111", aspectRatio: "16/9" }}
        >
          <button
            className="w-14 h-14 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
            style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
            aria-label="Reproducir video"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M7 4l12 7-12 7V4z" fill="white" />
            </svg>
          </button>
        </div>
      </main>
    </div>
  );
}
