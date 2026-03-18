
import './App.css'
import { ChatGroq } from '@langchain/groq';
import { ChatPromptTemplate, PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';

import { useState } from 'react';

const claroqnoespoderoso = import.meta.env.VITE_API_URL;


const getModelResponse = async ({ message }: { message: string }) => {
  //llamar el modelo a a lo bruto
  const model = new ChatGroq({ model: 'openai/gpt-oss-120b', temperature: 0, apiKey: claroqnoespoderoso })

  //1 templates from template y formate e invoke
  // const template = ChatPromptTemplate.fromTemplate('Describe un objeto que te parezca {adjetivo}')
  // const result = await template.format({ adjetivo: 'interesante' })

  // const messages = await model.invoke(result)
  // console.log(messages.content)
  // return messages.content



  // pipe binding 1 frommessages
  const template = ChatPromptTemplate.fromMessages([
    { role: 'system', content: 'Eres un Maestro Pokemon muy diestro, el usuario te pedira toda la informacion sobre un {pokemon}. Porfa devuelve la informacion en texto simple para simplemente copiarla en un parrafo' },
    { role: 'user', content: 'Dame toda la informacion acerca de el' }
  ])
  const chain = template.pipe(model).pipe(new StringOutputParser())

  const result = await chain.invoke({
    pokemon: { message }
  })

  return result


}


function App() {

  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(false)
  const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const data: any = Object.fromEntries(new FormData(e.target).entries())
    getModelResponse({ message: data.message }).then((res: any) => {
      setMessage(res)
    }).finally(() => {
      setLoading(false)
    })
  }

  return (
    <div className='flex flex-col gap-3 p-5'>
      <h1 className='text-3xl font-bold font-mono'><span className='text-red-600'>Poke</span><span className='text-white'>dex</span></h1>
      <p className='text-lg text-white'>Escribe el nombre del pokemon del que quieres saber</p>
      <form className='flex flex-col gap-3' onSubmit={handleSubmit} action="">

        <div>
          <input className='p-3 rounded-lg border-2 border-white text-white focus:opacity-80 transition' name="message"></input>
          {loading && <Loader />}
        </div>



      </form>
      <p className='text-white'>
        {message && message}
      </p>
    </div>
  )
}

export default App


function Loader() {
  return <div className='size-10 animate-spin'>
    <p className=' text-white text-3xl text-center'>↻</p>
  </div>
}