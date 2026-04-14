import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Cards from '../components/Cards';
import Carousel from '../components/Carousel';

function Home() {
  const [foodCategory, setFoodCategory] = useState([]);
  const [foodData, setFoodData] = useState([]);

  const loadData = async () => {
    try {
      let response = await fetch("http://localhost:5000/api/foodData", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (!response.ok) {
        console.error("Server error:", response.status);
        return;
      }

      const json = await response.json();
      console.log("API Response:", json);

      setFoodData(Array.isArray(json[0]) ? json[0] : []);
      setFoodCategory(Array.isArray(json[1]) ? json[1] : []);

    } catch (error) {
      console.error("Error loading data:", error);
    }
  }

  useEffect(() => {
    loadData();
  }, [])

  return (
    <div>
      <div><Navbar /></div>
      <div><Carousel /></div>

      <div className="container">
        {
          foodCategory.length !== 0
            ? foodCategory.map((data) => {
                return ( <div>
                  <div key={data._id}
                    className="fs-3 m-3">
                    {data.CategoryName}
                  </div>
                  <hr/>
                  {foodData.Length !== 0 ? foodData.map((data1)=>{
                    return(<div key={data1._id} className="m-3">
                      {data1.FoodName}
                    </div>)
                  }) : <div>No food Data available</div>}
                  </div>
                )
              })
            : <div>No categories available</div>
        }

        <Cards />
      </div>

      <div><Footer /></div>
    </div>
  )
}

export default Home