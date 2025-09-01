import { useState } from "react"

function Counter({ a, s, p }) {
    // console.log(x)

    var [count, setCountFn] = useState(a);

    function incCount() {
        setCountFn(count + s)
    }
    function decCount() {
        setCountFn(count - s)
    }
    return (

        <div className="p-2 m-2 w-25 d-flex justify-content-center w-100">
            <div className="border border-2 border-success p-3 m-2">
                <h1>Count:{count}</h1>
                <button className="btn btn-success m-2" onClick={() => {
                    incCount();
                }}>inc</button>
                <button className="btn btn-danger m-2" onClick={() => {
                    decCount()
                }}>Dec</button>
                <button className="btn btn-danger m-2" onClick={() => { p(count) }}>COUNTER</button>
            </div>
        </div>
    )
}
export default Counter