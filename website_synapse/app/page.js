import { Lora } from 'next/font/google'
import Image from "next/image";

const lora = Lora({subsets: ['latin']});

export default function Home() {
  return (
      <div className="mt-15 flex text-white bg-linear-to-r from-[#5336A7] to-[#5d4e8b] w-[90%] h-[650px] justify-center items-center overflow-clip rounded-3xl shadow-lg shadow-gray-400">
        <div className="bg-[url('/lidianenogueira.jpeg')] bg-cover bg-center hover:scale-102 duration-300 w-[715px] h-[650px] rounded-l-2xl">
        </div>
        <div className="bg-[url('/fundo_synapse.png')] bg-cover w-full h-full flex flex-col justify-center overflow-clip gap-5">
          <div className='w-[800px] mb-7'>
          <img src='logosynapse_branca.png' className=' ml-17 w-auto h-[100px]'/>
          </div>
          <p className="font-bold w-[800px] ml-20 ">Clínica de Neuropsicologia</p>
          <h1 className={`${lora.className} ml-20 text-5xl font-normal text-white leading-tight max-w-[800px]`}>Atendimento Online e Presencial em Campo Grande - MS</h1>
          <spam className="ml-20 max-w-[650px]">Atendimento psicológico especializado para todas as idades, neuropsicóloga experiente com foco em resultados reais para a sua saúde emocional.</spam>
          <spam className="ml-20 text-[12px] font-bold">Dra. LIDIANE COELHO NOGUEIRA DE LIMA</spam>
          <button className='cursor-pointer active:opacity-65 hover:scale-102 duration-250 bg-linear-to-r ml-20 from-gray-300 via-gray-200 to-gray-200 w-[400px] h-[50px] text-[#5336A7] font-bold rounded-lg'>Faça já o seu agendamento!</button>
        </div>
      </div>
  );
}