
import './App.css'

function App() {

  const [currentWord, setCurrentWord] = useState("kachori")

  const foodItems = [
    {
      name: "kachori",
      bgColor: "bg-[#ff0000]",
      textColor: "text-[#ffffff]"
    },
    {
      name: "vadapao",
      bgColor: "bg-[#ff0000]",
      textColor: "text-[#ffffff]"
    },
    {
      name: "jalebi",
      bgColor: "bg-[#ff0000]",
      textColor: "text-[#ffffff]"
    },
    {
      name: "rabri",
      bgColor: "bg-[#ff0000]",
      textColor: "text-[#ffffff]"
    },
    {
      name: "pani puri",
      bgColor: "bg-[#328AF1]",
      textColor: "text-[#ffffff]"
    },
    {
      name: "tikki",
      bgColor: "bg-[#F4EB13]",
      textColor: "text-[#ffffff]"
    },
    {
      name: "samosa",
      bgColor: "bg-[#2ED3E9]",
      textColor: "text-[#ffffff]"
    },
    {
      name: "aloo paratha",
      bgColor: "bg-[#298EC6]",
      textColor: "text-[#ffffff]"
    },
    {
      name: "chole bhature",
      bgColor: "bg-[#599137]",
      textColor: "text-[#ffffff]"
    },
    {
      name: "rajma chawal",
      bgColor: "bg-[#FFD742]",
      textColor: "text-[#ffffff]"
    }
  ]

  const foodItemList = foodItems.map((item) => {
    return (
      <div key={item.name} className={`${item.bgColor} ${item.textColor} p-2 rounded-lg `} >{item.name}</div>
    )
  })



  return (
    <>

      <div className='max-w-5xl mx-auto mt-10'>
        <div className='text-center'>
          <h1 className='text-[#F9F4DA] text-xl '>Guess the word</h1>
          <p className='text-[#8E8E8E] text-sm my-2'>Guess the word in under 10 attempts to keep the food world safe from boring food!</p>
        </div>

        <div className='flex flex-wrap gap-4 my-20  justify-center items-center'>
          {foodItemList}
        </div>
      </div>

    </>
  )
}

export default App
