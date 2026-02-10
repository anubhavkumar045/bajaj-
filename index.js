import express from "express"
import fetch from "node-fetch"
const app=express()
app.use(express.json())
const EMAIL="anubhav1098.be23@chitkarauniversity.edu.in"
const fib=n=>{
  let a=0
  let b=1
  let r=[]
  for(let i=0;i<n;i++){
    r.push(a)
    ;[a,b]=[b,a+b]
  }
  return r
}
const isPrime=n=>{
  if(n<2)return false
  for(let i=2;i*i<=n;i++){
    if(n%i===0)return false
  }
  return true
}
const gcd=(a,b)=>{
  return b===0?a:gcd(b,a%b)
}
const lcm=(a,b)=>{
  return(a*b)/gcd(a,b)
}
app.post("/bfhl",async(req,res)=>{
  try{
    const k=Object.keys(req.body)
    if(k.length!==1){
      return res.status(400).json({is_success:false})
    }
    let data
    if(k[0]==="fibonacci"){
      data=fib(req.body.fibonacci)
    }else if(k[0]==="prime"){
      data=req.body.prime.filter(isPrime)
    }else if(k[0]==="lcm"){
      data=req.body.lcm.reduce(lcm)
    }else if(k[0]==="hcf"){
      data=req.body.hcf.reduce(gcd)
    }else if(k[0]==="AI"){
      const r=await fetch("https://api.openai.com/v1/chat/completions",{
        method:"POST",
        headers:{
          Authorization:`Bearer ${process.env.OPENAI_KEY}`,
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          model:"gpt-3.5-turbo",
          messages:[{role:"user",content:req.body.AI}]
        })
      })
      const j=await r.json()
      data=j.choices[0].message.content.trim().split(" ")[0]
    }else{
      return res.status(400).json({is_success:false})
    }
    res.json({is_success:true,official_email:EMAIL,data})
  }catch{
    res.status(500).json({is_success:false})
  }
})
app.get("/health",(req,res)=>{
  res.json({is_success:true,official_email:EMAIL})
})
app.listen(process.env.PORT||3000)
