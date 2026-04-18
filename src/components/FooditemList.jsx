

const FoodItemList = () => {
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
    const foodList = foodItems.map((item, index) => {
        return (
            <div key={index} className={`${item.bgColor} ${item.textColor} p-2 rounded-lg `} >{item.name}</div>
        )
    })

    return (
        <>
            <div className='flex flex-wrap gap-4 my-20  justify-center items-center'>
                {foodList}
            </div>
        </>
    )
}

export default FoodItemList