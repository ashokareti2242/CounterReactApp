import Banner from './Banner'
import Navbar from './Navbar'
import Counter from './Counter'
import LikeIncAndDec from './likes-inc'
import Products from './products'

function App() {
{/* <>
 <Products></Products>
 </> */}
// }
  function abc(c){
    alert(c)
  }
  return (
    <div className='border border-2 border-success'>
      <h1>Master branch</h1>
      <LikeIncAndDec></LikeIncAndDec>

      <Counter a={100} s={5} p={abc}></Counter>
      <Counter a={200} s={100} p={abc}></Counter>
    </div>
  )
}

export default App
//component
