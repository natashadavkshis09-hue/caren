import { useEffect, useRef } from "react";

function Schedule({ currency, days }) {

  const canvasRef = useRef(null);

  useEffect(() => {

    fetch(
      `https://api.coingecko.com/api/v3/coins/${currency}/market_chart?vs_currency=usd&days=${days}`
    )
      .then(r => r.json())
      .then(data => {

        const prices = data.prices.map(item => item[1]);

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        ctx.clearRect(0,0,canvas.width,canvas.height);

        const min = Math.min(...prices);
        const max = Math.max(...prices);

        ctx.beginPath();
        ctx.strokeStyle = "cyan";
        ctx.lineWidth = 2;

        prices.forEach((price,index)=>{

          const x =
            (index / prices.length) * canvas.width;

          const y =
            canvas.height -
            ((price - min)/(max-min)) *
            canvas.height;

          if(index===0){
            ctx.moveTo(x,y);
          }else{
            ctx.lineTo(x,y);
          }

        });

        ctx.stroke();

      });

  }, [currency, days]);

  return (

    <canvas
      ref={canvasRef}
      width={500}
      height={250}
      style={{
        background:"#111",
        borderRadius:"10px",
        marginTop:"20px"
      }}
    />

  );
}

export default Schedule;