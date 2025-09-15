import IngredientModal from '../IngredientModal'

import './index.css'

const DishCards = props => {
  const {dishDetails, onAddDish, onRemoveDish, selectedDishes} = props
  const {id, name, description, image} = dishDetails

  const removeDish = () => {
    onRemoveDish(id);
  }

  const addDish = () => {
    onAddDish(id);
  }

  const getButton = () => {
    const exists = selectedDishes.some(dishId => dishId === id)
    if (exists) {
      return <button type="button" onClick={removeDish} className="add-remove-btn">Remove</button>
    } else {
      return <button type="button" onClick={addDish} className="add-remove-btn">Add+</button>
    }
  }
  return (
    <li className="dish-item">
      <div className="dish-details-container">
        <h1 className="dish-name">{name}</h1>
        <p className="dish-description">{description}</p>
        <IngredientModal dishDetails={dishDetails} />
      </div>
      <div className="button-image-container">
        <img src={image} alt="dish-card" className="dish-image" />
        {getButton()}
      </div>
    </li>
  )
}

export default DishCards