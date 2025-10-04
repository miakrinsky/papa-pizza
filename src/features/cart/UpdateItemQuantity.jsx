import { useDispatch } from "react-redux"
import Button from "../../ui/Button"
import { decreaseQuantity, increaseQuantity } from "./cartSlice"

function UpdateItemQuantity({pizzaId, currentQuantity}) {
    const dispatch = useDispatch()
    return (
        <div className="flex gap-1 items-center md:gap-3">
            <Button onClick={() => dispatch(decreaseQuantity(pizzaId))} type="round">-</Button>
            <span className="text-sm font-medium gap-2 ">{currentQuantity}</span>
            <Button onClick={() => dispatch(increaseQuantity(pizzaId))} type="round">+</Button>
        </div>
    )
}

export default UpdateItemQuantity
