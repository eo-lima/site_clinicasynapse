import { Inter, Inter_Tight, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-br"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="h-full w-full">
        <main className="flex flex-col justify-between bg-gray-300 min-h-screen overflow-clip items-center">
          <header className="w-full fixed flex flex-col z-99">
          <div className="flex p-10 items-center justify-between w-full h-[75px] bg-white/75 shadow-md/5 backdrop-blur-sm">
            <img src="logosynapse.png" className="w-auto h-[63px]"/>
            <div className="font-tight flex gap-5 text-md text-[#5336A7]">
              <button className="hover:scale-105 hover:border-b-1 hover:border-[#5336A7] duration-150 cursor-pointer">SOBRE</button>
              <button className="hover:scale-105 hover:border-b-1 hover:border-[#5336A7] duration-150 cursor-pointer">NOSSOS SERVIÇOS</button>
              <button className="hover:scale-105 hover:border-b-1 hover:border-[#5336A7] duration-150 cursor-pointer">SUBLOCAÇÃO</button>
              <button className="hover:scale-105 hover:border-b-1 hover:border-[#5336A7] duration-150 cursor-pointer">CONVÊNIOS</button>
              <button className="hover:scale-105 hover:border-b-1 hover:border-[#5336A7] duration-150 cursor-pointer">CONTATO</button>
            </div>
          </div>
            <div className="w-full h-[2px] bg-linear-to-r from-purple-300 via-purple-200 to-purple-300"></div>
          </header>
          <div className="flex flex-col h-full w-full pt-[77px] items-center">
            {children}
          </div>
          <footer className="text-white shadow-md/5 h-[75px] w-[1000px] bg-[#5336A7] rounded-t-md flex items-center justify-center mt-10">
            <p className="opacity-80 font-bold text-[13px] max-w-[600px] text-center">© CLÍNICA SYNAPSE - ATENDIMENTO NEUROPSICOLÓGICO EM CAMPO GRANDE MS - 2026. TODOS OS DIREITOS RESERVADOS. LIDIANE NOGUEIRA</p>
          </footer>
        </main>
      </body>
    </html>
  );
}
