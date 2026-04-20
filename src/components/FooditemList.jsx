
const FoodItemList = ({ foodItemsList }) => {

    const foodList = foodItemsList.map((item, index) => {
        console.log("item", item)
        return (
            <div key={index} className={`${item.bgColor} ${item.isDiscarded ? "opacity-25 after:content-['❌']" : ""} ${item.textColor} p-2 rounded-lg `} >{item.name}</div>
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