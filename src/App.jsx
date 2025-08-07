import React, { useState } from 'react'


function App() {
  const [data,setData] = useState([{name:"Amit Pal", "price":5000, "image":"https://media.istockphoto.com/id/984011410/photo/handsome-smiling-man-looking-away.webp?a=1&b=1&s=612x612&w=0&k=20&c=MJVOckSVPs5ziJE1yHuN21HYDMX4UVvjTAmAF_tSOpU="},
{name:"Amit Patel", "price":3400, "image":"https://media.istockphoto.com/id/1076475582/photo/young-indian-businessman-over-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=-fG5FAz734FdjcIy00ia1sy16KS3bKikIc4tmbKVAug="},
{name:"karan", "price":2000, "image":"https://media.istockphoto.com/id/1076475582/photo/young-indian-businessman-over-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=-fG5FAz734FdjcIy00ia1sy16KS3bKikIc4tmbKVAug="},
{name:"karan", "price":2000, "image":"https://media.istockphoto.com/id/1076475582/photo/young-indian-businessman-over-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=-fG5FAz734FdjcIy00ia1sy16KS3bKikIc4tmbKVAug="},
{name:"karan", "price":2000, "image":"https://media.istockphoto.com/id/1076475582/photo/young-indian-businessman-over-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=-fG5FAz734FdjcIy00ia1sy16KS3bKikIc4tmbKVAug="},
{name:"karan", "price":2000, "image":"https://media.istockphoto.com/id/1076475582/photo/young-indian-businessman-over-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=-fG5FAz734FdjcIy00ia1sy16KS3bKikIc4tmbKVAug="},
  ]
    
  )
  console.log(data)
  return (
    <div className='w-full h-screen bg-gray-100 flex items-center justify-center gap-4'> 
      {data.map((item,index)=>
        (
           <div key={index} className='bg-white p-6 rounded-lg shadow-lg'>
      <div className='flex gap-8'>
        <h1 className='text-2xl font-bold mb-4'>{item.name}</h1>
        </div>  
        <div className='flex gap-8'>
          <img className='w-64 h-64 object-cover rounded-lg' src={item.image} alt="" />
        </div>
        <div className='flex gap-8 mt-4'>
          <h1>price :{item.price}</h1>
        </div>
         </div>
      ))}
    </div>
  )
}

export default App