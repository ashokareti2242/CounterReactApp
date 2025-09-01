import { useState } from "react"

function LikeIncAndDec() {
    var [like, setCountFnInc] = useState(0)
    var [dislike, setCountFnDec] = useState(0)

    function LikeInc() {
        setCountFnInc(like + 1)
    }
   function LikeDec(){
    setCountFnDec(dislike + 1)
   }

    return (
        <div className="border border-2 border-dark p-4 m-2 w-25">
            <img className="d-block" height="200px" width="300px" src="https://images.unsplash.com/photo-1508349937151-22b68b72d5b1?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"></img>
            <div className="d-flex justify-content-center align-items-center">
            <h1 className="d-inline">{like}</h1>
            <button className="btn btn-danger" onClick={() => {
                LikeInc()
            }}><i class="bi bi-hand-thumbs-up-fill"></i></button>
            
           <h1 className="d-inline">{dislike}</h1>
           <button className="btn btn-warning" onClick={()=>{
            LikeDec()
           }}><i className="bi bi-hand-thumbs-down-fill"></i></button>
           </div>
        </div>
    )
}
export default LikeIncAndDec