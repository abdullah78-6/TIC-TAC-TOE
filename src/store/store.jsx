import { createContext, useState } from "react";

export const Donor=createContext();
export function Provid({children}){
    let [score1,setscore1]=useState(0);
    let [score2,setscore2]=useState(0);
    const [result,setresult]=useState(Array(9).fill(""));
    const [c,setc]=useState(0);
    const [display,setdisplay]=useState();
    let pl1=[];
    let pl2=[];
    for(let i=0;i<9;i++){
        pl1.push("X");
    }
    
    for(let i=0;i<9;i++){
        pl2.push("O");
    }
    
 function Add(index){
     if(result[index]!==""){
                alert("DATA IS ALREADY PRESENT");
                return ;
    }
           
       
        setc((prev)=>{
            
            let newcount=prev+1;
            let newresults=[...result];
            
            if(newcount%2===0){
                console.log("player2");
                newresults[index]=pl2[newcount%pl2.length];
            }
            else{
                console.log("player1");
                newresults[index]=pl1[newcount%pl1.length];
            }
            
            setresult(newresults);
            const winpatterns=[
                [0,1,2],[3,4,5],[6,7,8],//rows
                [0,3,6],[1,4,7],[2,5,8],//cols
                [0,4,8],[2,4,6],//diagnols
            ];
            for(let win of winpatterns){
                const[a,b,c]=win;
                if(newresults[a]&&newresults[a]===newresults[b]&&newresults[a]===newresults[c]){
                    if(newresults[a]==="X"){
                    alert("PLAYER 1 WINS");
                    setdisplay("PLAYER 1 WINS AND PLAYER 2 LOOSE THE GAME ")
                    setscore1(score1+1);
                    return ;
                    }
                     
                 


                    else{
                    alert("PLAYER 2 WINS ");
                    setdisplay("PLAYER 2 WINS AND PLAYER 1 LOOSE THE GAME ")
                    setscore2(score2+1);
                    return ;

                }
                return ;
                }
                    
                
            }
            if(!newresults.includes("")){
                        alert ("GAME IS DRAW ");
                        setdisplay("GAME IS DRAW");
                        return ;
                    }
            
          
          
            
            
         return newcount;
        });
        console.log(c);
}
function reset(){
    console.log("reset");
    setresult(Array(9).fill(""));
    setc(0);
    setscore1("");
    setscore2("");
    setdisplay("");
}
    return (
        <Donor.Provider value={{Add,score1,score2,result,display,reset}}>
            {children}
        </Donor.Provider>
    )

}
