import {useState} from 'react';

import dishesList from './data/mockDishes';
import Filters from './components/Filters';
import DishList from './components/DishList';

import './App.css';

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("STARTER");
  const [isVegOnly, setVegOnly] = useState(false);
  const [isNonvegOnly, setNonvegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);

  const onAddDish = id => {
    setSelectedDishes([id, ...selectedDishes]);
  }

  const onRemoveDish = id => {
    const filterSelectedDishes = selectedDishes.filter(eachDish => eachDish !== id);
    setSelectedDishes([...filterSelectedDishes]);
  }

  const onSearchChange = value => {
    setSearchTerm(value); //change value by user search
  }

  const onCategoryChange = id => {
    setSelectedCategory(id); //change category by user selected category
  }

  const onVegOnlyChange = () => {
    setVegOnly(!isVegOnly); //change veg option by user action on checkbox
  }

  const onNonvegOnlyChange = () => {
    setNonvegOnly(!isNonvegOnly); // change non-veg option by user action on checkbox
  }

  let filteredDishesList = dishesList.filter(eachDish => // here created variable and filter the dishes by user search and selected category
    eachDish.mealType === selectedCategory && eachDish.name.toLowerCase().includes(searchTerm)
  )

  if (isVegOnly && isNonvegOnly) { // here filter both the veg and non-veg if user want to check both check-boxes
    filteredDishesList = dishesList.filter(eachDish => 
      eachDish.mealType === selectedCategory && eachDish.name.toLowerCase().includes(searchTerm)
    )
  } else if (!isVegOnly && !isNonvegOnly) { //here filter both the beg and non-veg if user uncheck both check-boxes
    filteredDishesList = dishesList.filter(eachDish => 
      eachDish.mealType === selectedCategory && eachDish.name.toLowerCase().includes(searchTerm)
    )
  } else if (isVegOnly) { // here filter only veg if user want to check only on veg check-box
    filteredDishesList = filteredDishesList.filter(eachDish => eachDish.type === 'VEG');
  } else if (isNonvegOnly) { // here filter only non-veg if user want to check non-veg only on non-veg check-box
    filteredDishesList = filteredDishesList.filter(eachDish => eachDish.type === 'NON-VEG')
  }
  return (
    <div className="app-container">
      <Filters fixed // here call the Filter component and pass related props
        onSearchChange={onSearchChange}
        searchTerm={searchTerm}
        onCategoryChange={onCategoryChange}
        activeCategory={selectedCategory}
        onVegOnlyChange={onVegOnlyChange}
        onNonvegOnlyChange={onNonvegOnlyChange}
      />
      <DishList 
        filteredDishesList={filteredDishesList} 
        onAddDish={onAddDish}
        onRemoveDish={onRemoveDish}
        selectedDishes={selectedDishes}
      />
      <div className="dish-count-btn-container">
        <p className="total-dish-count">Total Dish Selected {selectedDishes.length}</p>
        <button type="button" className="continue-btn">Continue</button>
      </div>
      
    </div>
  );
}

export default App;
