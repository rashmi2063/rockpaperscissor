let userscore=0;
let aiscore=0;
function rockPaperScissor(val){
    let use_choice; 
    if(val=='rock'){
        use_choice='rock'
        document.getElementById('uchoice').innerText=`User choice is ${use_choice}`;
    }else if(val=='paper'){
        use_choice='paper'
        document.getElementById('uchoice').innerText=`User choice is ${use_choice}`;
    }else{
        use_choice='scissor'
        document.getElementById('uchoice').innerText=`User choice is ${use_choice}`;
    }

    let num=Math.ceil(Math.random()*100);
    let ai_choice;
    if(num>0&&num<=33){
        ai_choice='rock';
        document.getElementById('aichoice').innerText=`Computer choice is ${ai_choice}`;
    }else if(num>33&&num<=66){
        ai_choice='paper';
         document.getElementById('aichoice').innerText=`Computer choice is ${ai_choice}`;
    }else{
        ai_choice='scissor'
         document.getElementById('aichoice').innerText=`Computer choice is ${ai_choice}`;
    }

    // COMPARING THE USER AND COMPUTER CHOICE
    if(use_choice==ai_choice){
         document.getElementById('win').innerText=`Match Draw`;
    }
    else if(use_choice=='rock'&&ai_choice=='paper'){
        document.getElementById('win').innerText=`Computer has won`;
        aiscore++;
    }else if(use_choice=='rock'&&ai_choice=='scissor'){
        document.getElementById('win').innerText=`User has won`;
        userscore++;
    }else if(use_choice=='paper'&&ai_choice=='rock'){
        document.getElementById('win').innerText=`User has won`;
        userscore++;
    }else if(use_choice=='paper'&&ai_choice=='scissor'){
        document.getElementById('win').innerText=`Computer has won`;
        aiscore++;
    }else if(use_choice=='scissor'&&ai_choice=='rock'){
        document.getElementById('win').innerText=`Computer has won`;
        aiscore++;
    }else if(use_choice=='scissor'&&ai_choice=='paper'){
        document.getElementById('win').innerText=`User has won`;
        userscore++;
    }

    document.getElementById('uscore').innerHTML=`User Score : ${userscore}`
    document.getElementById('aiscore').innerHTML=`Computer Score : ${aiscore}`



    console.log(num)
}