export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center px-4">

      
      <div className="flex flex-col items-center justify-center w-full max-w-sm">

        
        <img src="logo1.png" alt="Logo" className="w-45 h-30 mb-4 rounded-full border-4 border-blue-300 shadow-lg bg-black/50"/>

        
        <h1 className="text-2xl font-bold mb-2">Yuri Santos • Desenvolvedor</h1>

        
        <p className="text-gray-300 mb-6 text-center">Site de cunho educacional, feito por mim.</p>

        
        <div className="flex flex-col gap-4 w-full">
          

          
          <a
            href="/portfolio.txt"
            download
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded text-center transition duration-300 hover:scale-105"
          >
            Baixar Portfólio
          </a>

          <a
            href="https://www.linkedin.com/in/yuri-santos-a522762b9?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded text-center transition duration-300 hover:scale-105"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/YuriSaints"
            className="bg-gray-700 hover:bg-gray-800 text-white py-3 px-4 rounded text-center transition duration-300 hover:scale-105"
          >
            GitHub
          </a>
        </div>

      </div>
    </div>
  );
}
