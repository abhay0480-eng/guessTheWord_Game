
import { useState } from "react"
import FoodItemList from "./components/FooditemList.jsx"



function App() {

  const [currentWord, setCurrentWord] = useState("kachori")

  const fillBlanks = currentWord.split("").map((letter) => {
    return (
      <p className="w-10 h-10 bg-[#323232] flex justify-center items-center" key={letter}>__</p>
    )
  })

  return (
    <>

      <div className='max-w-5xl mx-auto mt-10'>
        <div className='text-center'>
          <h1 className='text-[#F9F4DA] text-xl '>Guessthe word</h1>
          <p className='text-[#8E8E8E] text-sm my-2'>Guess the word in under 10 attempts to keep the food world safe from boring food!</p>
        </div>

        <FoodItemList />
        <div className="flex justify-center gap-2">
          {fillBlanks}
        </div>
      </div>

    </>
  )
}

export default App
