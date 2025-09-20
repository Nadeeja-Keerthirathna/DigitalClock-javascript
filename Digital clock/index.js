const gettime=()=>{
    const nowT=new Date();
    const nowhours=nowT.getHours().toString().padStart(2,0);
    const nowmin=nowT.getMinutes().toString().padStart(2,0);
    const nowsec=nowT.getSeconds().toString().padStart(2,0);
    const time=`${nowhours}:${nowmin}:${nowsec}`;
    document.querySelector(".clock").innerText=time;
    console.log(time);

}
gettime();
setInterval(gettime,1000)