import React from 'react'
import "./Header.css";

const Header = () => {
  return (
    <div className='main-container'>

        <div className='navbar'>
          <div className='logo'>
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ2efvqoQq0H7DZJoUcwQgh3PoFcxEc5ACOg&s" alt="" />
<p>Swiggy</p>
</div>
<div  className='home'>
  <ol>
    <a href="#">Swiggy Corporate</a>
    <a href="#">Partner with us</a>
    <a href="#"><button className='button1'>Get the App</button></a>
    <a href="#"><button className='login'> Log in</button></a>
  </ol>
</div>
        </div>

    

        <div className='heading'>
          <h1>Order food & groceries. Discover <br /> best restaurants. Swiggy it!</h1>
          <div className='inputs'>
            <input type="text" placeholder='Enter your delivery location' name="location" id="" />
                    <input type="text" placeholder='Search for restaurant, item or more' name="location" id="" />
          </div>
        
        </div>

     
<div className='picture'>
   <div className='food'>
          <h1>FOOD DELIVERY</h1>
          <p>FROM RESTAURANTS</p>
          <button>UPTO 60% OFF</button>
          <img src="https://www.freeiconspng.com/uploads/restaurant-food-dish-png-10.png" alt="" />
        </div>

        <div className='food'>
          <h1>INSTAMART</h1>
          <p>INSTANT GROCERY</p>
          <button>UPTO 40% OFF</button>
          <img src="https://static.vecteezy.com/system/resources/thumbnails/071/766/404/small/brown-paper-grocery-bag-overflowing-with-fresh-food-including-lettuce-tomatoes-bananas-bread-and-milk-isolated-on-white-background-free-png.png" alt="" />
        </div>

        <div className='food'>
          <h1>DINEOUT</h1>
          <p>EAT OUT & SAVE MORE</p>
          <button>UPTO 50% OFF</button>
          <img src="https://png.pngtree.com/png-clipart/20240229/original/pngtree-pink-valentine-menu-concept-png-image_14446546.png" alt="" />
        </div>

     
</div>


   <div className='empty'></div>

   
    </div>
  )
}

export default Header