
import { useState } from "react"
import FoodItemList from "./components/FooditemList.jsx"
import { foodItems } from "../utility/foodItemList.js"
import Confetti from 'react-confetti-boom';
import bollywoodMovies from "../utility/data.js"



function App() {

  const [currentWord, setCurrentWord] = useState("burger")
  const [guessedLetters, setGuessedLetters] = useState([])
  const [wrongGuessedLetters, setWrongGuessedLetters] = useState([])

  const isGameWon = currentWord.split('').every((letter) => guessedLetters.includes(letter.toLowerCase()))
  const isGameLost = wrongGuessedLetters.length === 10 && !isGameWon ? true : false


  const fillBlanks = currentWord.split("").map((letter) => {
    return (
      <>
        {!isGameLost ? <p className="w-10 h-10 bg-[#323232] flex justify-center items-center text-[#F9F4DA] font-bold" key={letter}>{guessedLetters.includes(letter.toLowerCase()) ? letter.toUpperCase() : "__"}</p> : <p className={`w-10 h-10 bg-[#323232] ${!guessedLetters.includes(letter.toLowerCase()) ? "text-[#EC5D49]" : "text-[#F9F4DA]"}  flex justify-center items-center font-bold`} key={letter}>{letter.toUpperCase()}</p>}
      </>

    )
  })

  const keyboardLayout = Array.from({ length: 26 }, (_, index) => String.fromCharCode(65 + index))

  const handleClick = (letter) => {
    if (currentWord.toLowerCase().includes(letter.toLowerCase())) {
      setGuessedLetters(pre => [...pre, letter.toLowerCase()])

    } else {
      setWrongGuessedLetters(pre => [...pre, letter.toLowerCase()])
    }
  }

  const foodItemsList = foodItems.map((item, index) => index < wrongGuessedLetters.length ? { ...item, isDiscarded: true } : item)

  const keyboard = keyboardLayout.map((letter) => {
    const bgColorKeyBtn = wrongGuessedLetters.includes(letter.toLowerCase()) ? "bg-[#EC5D49]" : guessedLetters.includes(letter.toLowerCase()) ? "bg-[#10A95B]" : "bg-[#FCBA29]"

    return (
      <button disabled={(isGameWon || isGameLost)} onClick={() => handleClick(letter)} className={`w-10 h-10 ${bgColorKeyBtn} flex justify-center items-center cursor-pointer rounded-lg ${isGameWon || isGameLost ? "opacity-50" : ""} border-2 border-white`} key={letter}>{letter}</button>
    )
  })

  const handleReset = () => {
    setCurrentWord(bollywoodMovies[Math.floor(Math.random() * bollywoodMovies.length)])
    setGuessedLetters([])
    setWrongGuessedLetters([])
  }

  return (
    <>
      {/* {isGameWon && <Toaster />} */}
      {isGameWon && <Confetti mode="boom" particleCount={200} colors={['#ff577f', '#ff884b']} effectCount={3} />}
      <div className='max-w-5xl mx-auto mt-10 px-20'>
        <div className='text-center'>
          <h1 className='text-[#F9F4DA] text-xl '>Guess the Bollywood movie name</h1>
          <p className='text-[#8E8E8E] text-sm my-2'>Guess the Bollywood movie name in under 10 attempts to keep the food world safe from boring food!</p>
        </div>

        <FoodItemList foodItemsList={foodItemsList} />

        {(isGameWon || isGameLost) && <div className={`${isGameWon ? "bg-[#10A95B]" : "bg-[#BA2A2A]"} text-white p-4 rounded-lg text-center my-5`}>
          <h3 className="text-xl font-semibold">{isGameWon ? "You won !!" : "You lost !!"}</h3>
          <p>{isGameWon ? "Well done! 🎉" : "Better luck next time! 😞"}</p>
        </div>}


        <div className="flex justify-center gap-2">
          {fillBlanks}
        </div>
        <div className="flex justify-center gap-2 flex-wrap items-center my-10 px-20" >
          {keyboard}
        </div>
        {(isGameWon || isGameLost) && <div className="flex justify-center">
          <button onClick={() => handleReset()} className="px-10 py-2 bg-[#11B5E5] text-[#1E1E1E] font-semibold rounded-lg cursor-pointer">New Game</button>
        </div>}
      </div>

    </>
  )
}

export default App
