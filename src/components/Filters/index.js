import { CiSearch } from "react-icons/ci";

import './index.css';

const categoriesList = [
  {id: "STARTER", name: "Starter"},
  {id: "MAIN COURSE", name:"Main Course"},
  {id: "DESSERT", name: "Dessert"},
  {id: "SIDES", name: "Sides"}
]

const Filters = props => {
  const {searchTerm, 
        onSearchChange,
        activeCategory, 
        onCategoryChange,
        onVegOnlyChange,
        onNonvegOnlyChange,
  } = props;

  const changeSearch = event => {
    onSearchChange(event.target.value.toLowerCase());
  }

  const changeVeg = () => {
    onVegOnlyChange()
  }

  const changeNonveg = () => {
    onNonvegOnlyChange()
  }

  let selectedDish;
    if (activeCategory === "STARTER") {
      selectedDish = "Starter Selected"
    } else if (activeCategory === "MAIN COURSE") {
      selectedDish = "Main Courses Selected"
    } else if (activeCategory === "DESSERT") {
      selectedDish = "Dessert Selected"
    } else {
      selectedDish = "Sides Selected"
    }

  const getCategoryButton = categoryDetails => {
    const {id, name} = categoryDetails;
    const buttonClassName = activeCategory === id ? 'selected-button' : 'unselected-button';
    const changeCategory = () => {
      onCategoryChange(id);
    }
    return (
      <li key={id} className="category-item">
        <button type="button" onClick={changeCategory} className={buttonClassName}>{name}</button>
      </li>
    )
  }
  return (
    <div className="filters-container">
      <div className="user-search-container">
        <input type="text" className="search-bar" value={searchTerm} placeholder="Search dish for your party...." onChange={changeSearch} />
        <CiSearch className="search-icon" />
      </div>
      <ul className="category-buttons-container">
        {categoriesList.map(eachCategory => (
          getCategoryButton(eachCategory)
        ))}
      </ul>
      <div className="dishescount-checkboxes-container">
        <p className="dish-count-text">{selectedDish}</p>
        <div className="checkbox-filter-container">
          <div className="veg-filter-container">
            <input id="veg" type="checkbox" className="check-box" onClick={changeVeg} />
            <label htmlFor="veg" className="label-text">veg</label>
          </div>
          <div className="nonveg-filter-container">
            <input id="non-veg" type="checkbox" className="check-box" onClick={changeNonveg} />
            <label htmlFor="non-veg" className="label-text">non-veg</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Filters;