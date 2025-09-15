import DishCards from '../DishCards'

import './index.css'

const DishList = props => {
  const {filteredDishesList, onAddDish, onRemoveDish, selectedDishes} = props
  if (filteredDishesList.length === 0) {
    return (
      <div className="no-dishes-container">
        <p className="no-found-text">No dishes found</p>
      </div>
    )
  } else {
    return (
      <ul className="dishes-list-container">
        {filteredDishesList.map(eachDish => 
          <DishCards 
            dishDetails={eachDish}
            onAddDish={onAddDish}
            onRemoveDish={onRemoveDish}
            selectedDishes={selectedDishes}
          />
        )}
      </ul>
    )
  }
}

export default DishList