import { useContext } from "react";
import { Donor } from "../store/store";
import { useState } from "react";
import styles from "./button.module.css";
function But(){
    const {Add,score1,score2,result,display,reset}=useContext(Donor);

    return <>
    <div className={styles.main}>
         
    <button className={styles.bt1}  onClick={()=>Add(0)}>{result[0]}</button>
    <button className={styles.bt2} onClick={()=>Add(1)}>{result[1]}</button>
    <button className={styles.bt3} onClick={()=>Add(2)}>{result[2]}</button>
   
    </div>
    <div className={styles.main2}>
    <button className={styles.bt4} onClick={()=>Add(3)}>{result[3]}</button>
    <button className={styles.bt5} onClick={()=>Add(4)}>{result[4]}</button>
    <button className={styles.bt6} onClick={()=>Add(5)}>{result[5]}</button>
    </div>
    <div>
    <button className={styles.bt7} onClick={()=>Add(6)}>{result[6]}</button>
    <button className={styles.bt8} onClick={()=>Add(7)}>{result[7]}</button>
    <button className={styles.bt9} onClick={()=>Add(8)}>{result[8]}</button>
    </div>
    <div className={styles.score}>
        <h1 className={styles.score1}>PLAYER 1 SCORE IS {score1}</h1>
        <h1 className={styles.score2}>PLAYER 2 SCORE IS {score2}</h1>
        <h1 className={styles.score3}> THE FINAL RESULT IS :{display}</h1>
        

    </div>
    <button className={styles.res} onClick={reset}>RESET</button>
    </>

}
export default But;