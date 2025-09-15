import './index.css'

import Modal from 'react-modal'
import {useState} from 'react'

Modal.setAppElement("#root"); // Important for accessibility


const IngredientModal = props => {
    const [isOpen, setIsOpen] = useState(false);
    const {dishDetails} = props;
    const {name, description, image, ingredients} = dishDetails;
    const getIngredient = ingredientDetails => {
      const {name, quantity} = ingredientDetails;
      return (
        <li className="ingredient-items-container">
          <h1 className="ingredient-name">{name}</h1>
          <p className="ingredient-quantity">{quantity}</p>
        </li>
      )
    }
    return (
       <div className="modal-container">
       <button className="ingredient-btn" onClick={() => setIsOpen(true)}>Ingredient</button>
        <Modal
          isOpen={isOpen}
          onRequestClose={() => setIsOpen(false)}
          style={{
            content: {
              height: "400px",
              width: "400px",
              margin: "auto",
              padding: "20px",
              borderRadius: "10px",
            },
          overlay: { backgroundColor: "rgba(0,0,0,0.5)" },
        }}
      >
        <div className="modal-ingredient-container">
          <img src={image} alt="dish-item" className="dish-image" />
          <div className="heading-removebtn-container">
             <h1 className="dish-name">{name}</h1>
             <button type="button" className="close-btn" onClick={() => setIsOpen(false)}>Remove</button>
          </div>
           <p className="dish-description"><span className="span-text">North indian </span>{description}</p>
           <h2 className="ingredient-heading">Ingredients</h2>
           <ul className="ingredient-list-container">
              {ingredients.map(eachIngredient => (
                getIngredient(eachIngredient)
              ))}
           </ul>
        </div>
      </Modal>
    </div>
  );
}


export default IngredientModal