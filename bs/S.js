const e =require("express")
const b =require("cors")
const a =e()
a.use(b())
a.use(e.json())



a.listen(3000,()=>{
    console.log("running como")
})