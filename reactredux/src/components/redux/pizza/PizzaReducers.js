import { ORDER_PIZZA } from "./PizzaTypes";
const initialState = {
    pizzaSize : 100
}

const pizzaReducer = (state =initialState, action) => {
    switch(action.type){
        case ORDER_PIZZA : 
            return {
                ...state,
                pizzaSize : state.pizzaSize - 1
            }
        default : 
            return state;
    }
}

export default pizzaReducer;