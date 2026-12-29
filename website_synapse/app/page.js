import { Lora } from 'next/font/google'
import Image from "next/image";
import { BrainCog, BrainCircuit, Puzzle, BookOpen, HeartPulse, Scale } from 'lucide-react';

const lora = Lora({subsets: ['latin']});

export default function Home() {
  return (
    <main className='flex flex-col items-center w-full gap-10'>
      <div className="mt-15 flex text-white bg-linear-to-r from-[#5336A7] to-[#5d4e8b] w-[90%] h-[650px] justify-center items-center overflow-clip rounded-3xl shadow-lg shadow-gray-400">
        <div className="bg-[url('/lidianenogueira.jpeg')] z-0 bg-cover bg-center hover:scale-102 duration-300 w-[715px] h-[650px] rounded-l-2xl">
        </div>
        <div className="bg-[url('/fundo_synapse.png')] bg-cover w-full h-full flex flex-col justify-center overflow-clip gap-5">
          <div className='w-[800px] mb-7'>
          <img src='logosynapse_branca.png' className=' ml-17 w-auto h-[100px]'/>
          </div>
          <p className="font-bold w-[800px] ml-20 ">Clínica de Neuropsicologia</p>
          <h1 className={`${lora.className} ml-20 text-5xl font-normal text-white leading-tight max-w-[800px]`}>Atendimento Online e Presencial em Campo Grande - MS</h1>
          <spam className="ml-20 max-w-[650px]">Atendimento psicológico e neuropsicológico para todas as idades, com experiência, acolhimento e cuidado individualizado com a sua saúde emocional.</spam>
          <spam className="ml-20 text-[12px] font-bold">Dra. LIDIANE COELHO NOGUEIRA DE LIMA</spam>
          <button className='cursor-pointer active:opacity-65 hover:scale-102 duration-250 bg-linear-to-r ml-20 from-gray-300 via-gray-200 to-gray-200 w-[400px] h-[50px] text-[#5336A7] font-bold rounded-lg'>Faça já o seu agendamento!</button>
        </div>
      </div>

      <div className='w-[90%] h-[2px] bg-linear-to-r from-gray-400 via-gray-300 to-gray-400 rounded-full'></div>

      <div className='h-auto py-8 bg-white w-full flex flex-col items-center justify-center gap-6'>
        <h1 className={`${lora.className} text-3xl font-normal text-[#5336A7] leading-tight max-w-[800px]`}>Nossos Serviços</h1>
        <div className='mt-4 grid grid-cols-3 gap-x-14 gap-y-7'>

          <div className='flex flex-col gap-0 w-[420px] h-[380px] rounded-lg overflow-clip'>
            <div className='gap-2 px-4 font-bold flex items-center h-[90px] w-full bg-[#5336A7] z-20 shadow-black/20 shadow-md'>
              <BrainCog size={35}/>
              <p className='text-lg'>Avaliação Neuropsicológica</p>
            </div>
            <div className='flex items-center h-full w-full bg-gray-300'>
              <p className='text-[#5336A7] text-xl mx-6 my-3'>Esquecimentos, dificuldade de atenção ou de aprendizagem estão afetando a rotina? A avaliação investiga como funcionam <strong>memória, atenção, linguagem e raciocínio</strong>, ajudando a entender a origem dessas dificuldades. Com isso, você ou sua família conhecem os pontos fortes e os que precisam de apoio, e recebem orientações para os próximos passos.</p>
            </div>
          </div>

          <div className='flex flex-col gap-0 w-[420px] h-[380px] rounded-lg overflow-clip'>
            <div className='gap-2 px-4 font-bold flex items-center h-[90px] w-full bg-[#5336A7] z-20 shadow-black/20 shadow-md'>
              <BrainCircuit size={35}/>
              <p className='text-lg'>Avaliação Psicológica</p>
            </div>
            <div className='flex items-center h-full w-full bg-gray-300'>
              <p className='text-[#5336A7] text-xl mx-6 my-3'>Ansiedade, mudanças de humor ou de comportamento têm dificultado o seu dia a dia? A avaliação investiga <strong>aspectos emocionais, comportamentais e de personalidade</strong>, por meio de entrevistas e instrumentos reconhecidos. Ela ajuda você a compreender melhor o que está vivendo e indica os caminhos de cuidado mais adequados.</p>
            </div>
          </div>

          <div className='flex flex-col gap-0 w-[420px] h-[380px] rounded-lg overflow-clip'>
            <div className='gap-2 px-4 font-bold flex items-center h-[90px] w-full bg-[#5336A7] z-20 shadow-black/20 shadow-md'>
              <Puzzle size={35}/>
              <p className='text-lg'>Avaliação de TEA e TDAH</p>
            </div>
            <div className='flex items-center h-full w-full bg-gray-300'>
              <p className='text-[#5336A7] text-xl mx-6 my-3'><strong>Desatenção, agitação ou dificuldades na interação social</strong> têm chamado a atenção, em você ou em quem você ama? A avaliação investiga esses sinais, considerando a história de vida e o comportamento em diferentes contextos. O resultado ajuda a esclarecer o diagnóstico e orienta o apoio em casa, na escola ou no trabalho.</p>
            </div>
          </div>

          <div className='flex flex-col gap-0 w-[420px] h-[380px] rounded-lg overflow-clip'>
            <div className='gap-2 px-4 font-bold flex items-center h-[90px] w-full bg-[#5336A7] z-20 shadow-black/20 shadow-md'>
              <BookOpen size={35}/>
              <p className='text-lg'>Dificuldade de Aprendizagem</p>
            </div>
            <div className='flex items-center h-full w-full bg-gray-300'>
              <p className='text-[#5336A7] text-xl mx-6 my-3'><strong>A leitura, a escrita, a matemática ou a atenção nos estudos</strong> têm sido um desafio? A avaliação identifica os fatores que afetam a aprendizagem e reconhece também as potencialidades. Com isso, a família e a escola recebem orientações para apoiar melhor quem está aprendendo.</p>
            </div>
          </div>


          <div className='flex flex-col gap-0 w-[420px] h-[380px] rounded-lg overflow-clip'>
            <div className='gap-2 px-4 font-bold flex items-center h-[90px] w-full bg-[#5336A7] z-20 shadow-black/20 shadow-md'>
              <HeartPulse size={35}/>
              <p className='text-lg'>Declínio Cognitivo</p>
            </div>
            <div className='flex items-center h-full w-full bg-gray-300'>
              <p className='text-[#5336A7] text-xl mx-6 my-3'><strong>Esquecimentos frequentes ou confusão</strong> têm preocupado você ou alguém da família? A avaliação investiga a memória e outras funções, ajudando a diferenciar o envelhecimento esperado de sinais que pedem atenção. Quanto antes isso é identificado, melhor se planeja o cuidado para preservar a autonomia.</p>
            </div>
          </div>

          <div className='flex flex-col gap-0 w-[420px] h-[380px] rounded-lg overflow-clip'>
            <div className='gap-2 px-4 font-bold flex items-center h-[90px] w-full bg-[#5336A7] z-20 shadow-black/20 shadow-md'>
              <Scale size={35}/>
              <p className='text-lg'>Psicologica Forense e Jurídica</p>
            </div>
            <div className='flex items-center h-full w-full bg-gray-300'>
              <p className='text-[#5336A7] text-xl mx-6 my-3'>Está em um processo que envolve questões emocionais ou cognitivas, como <strong>guarda de filhos ou capacidade civil?</strong> A avaliação analisa o caso com rigor técnico e ético e resulta em laudos ou pareceres. Esses documentos ajudam a esclarecer os fatos psicológicos relevantes para a decisão judicial.</p>
            </div>
          </div>

        </div>
      </div>

    </main>
  );
}