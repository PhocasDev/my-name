import React from 'react'
// import ProductDashBoad from './componets/ProductDashBoad'
// import Button from './componets/Button'
// import Product from './componets/Product'
// import AllClass from './Lists/AllClass'
import { Routes,Route } from 'react-router-dom'
import Home from './assets/Home'
import Contact from './assets/Contact'
import About from './assets/About'
const App = () => {
  return (
    <div>
      {/* <ProductDashBoad/>
      <h1>All Me</h1>
      <Button/>
      <p>My School is codding</p>
      <Product/>
      <h1>My Name Is Phocas</h1>
      <AllClass name="Phocas" age="20" status="Welcome"/>
      <p>OUR ADDRESS IS RWANDA</p>
      <Button Home="Rwanda"contact="0787888888"about="The Word Every day it change." /> */}
<div>
  <Routes>
    <Route path='/'element={ <Home /> }/>
    <Route path='/ About'element={About}/>
    <Route path='/ Contact' element={Contact}/>

  </Routes>
</div>

    </div>

  




  )
}

export default App









