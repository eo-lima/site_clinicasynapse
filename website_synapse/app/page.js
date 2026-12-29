import { Lora } from 'next/font/google'
import Image from "next/image";

const lora = Lora({subsets: ['latin']});

export default function Home() {
  return (
      <div className="flex text-white bg-gray-400 w-full h-[450px] justify-center">
        <img src="lidianenogueira.jpeg" className="m-10 w-auto h-[600px] hover:scale-102 duration-500 hover:shadow-sm hover:shadow-gray-800"/>
        <div className="w-full mt-10">
          <p className="font-bold">Clínica de Neuropsicologia</p>
          <h1 className={`${lora.className} text-5xl font-normal text-white leading-tight max-w-[500px]`}>Atendimento Online e Presencial em Campo Grande - MS</h1>
        </div>
      </div>
  );
}
