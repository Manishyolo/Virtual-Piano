let white_key = document.querySelectorAll(".white-key");
let Black_key = document.querySelectorAll(".black-key");
const key_container = document.querySelector(".key-container");


let white_key_audio = [...white_key].map((val)=>{
     return val.attributes[1].nodeValue
});

let Black_key_audio = [...Black_key].map((val)=>{
     return val.attributes[1].nodeValue
})


document.addEventListener("keydown",function(e){
         
       white_key.forEach((elem)=>{
            
            
             if(e.key === elem.innerText.toLowerCase()){
              
                elem.style.transform = `translateY(3%)`
                elem.style.boxShadow = "none"
                elem.style.border = "1px solid gray"
                setTimeout(()=>{
                      elem.style.transform = `translateY(0%)`
                        elem.style.boxShadow = "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px";
                        elem.style.border = "none"
                },200)
             }
        })
        Black_key.forEach((elem)=>{
            
            
             if(e.key === elem.innerText.toLowerCase()){
               
                elem.style.transform = `translateY(-6%)`
                elem.style.boxShadow = "none"
              
                setTimeout(()=>{
                      elem.style.transform = `translateY(-10%)`
                        elem.style.boxShadow = "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px";
                       
                },200)
             }
        })
        

  switch (e.key) {
    case  "a" :
          Playaudio(white_key_audio[0])
        break;
  case  "b" :
          Playaudio(white_key_audio[1])
        break;
          case  "c" :
          Playaudio(white_key_audio[2])
        break;
        case  "d" :
          Playaudio(white_key_audio[3])
        break;
          case  "e" :
          Playaudio(white_key_audio[4])
        break;
          case  "f" :
          Playaudio(white_key_audio[5])
        break;
          case  "g" :
          Playaudio(white_key_audio[6])
        break;
          case  "h" :
          Playaudio(white_key_audio[7])
        break;
          case  "i" :
          Playaudio(white_key_audio[8])
        break;
          case  "j" :
          Playaudio(white_key_audio[9])
        break;
          case  "k" :
          Playaudio(white_key_audio[10])
        break;
          case  "l" :
          Playaudio(white_key_audio[11])
        break;
          case  "m" :
          Playaudio(Black_key_audio[0])
        break;
  case  "n" :
          Playaudio(Black_key_audio[1])
        break;
          case  "o" :
          Playaudio(Black_key_audio[2])
        break;
          case  "p" :
          Playaudio(Black_key_audio[3])
        break;
          case  "q" :
          Playaudio(Black_key_audio[4])
        break;
          case  "r" :
          Playaudio(Black_key_audio[5])
        break;
          case  "s" :
          Playaudio(Black_key_audio[6])
        break;
          case  "t" :
          Playaudio(Black_key_audio[7])
        break;
          case  "u" :
          Playaudio(Black_key_audio[8])
        break;
          case  "v" :
          Playaudio(Black_key_audio[9])
        break;
    default:
        break;
  }
   
    
             
})

key_container.addEventListener("click",function(e){

    let value = e.target.innerText.toLowerCase()
   

  white_key.forEach((elem)=>{
            
            
             if(value === elem.innerText.toLowerCase()){
                
                elem.style.transform = `translateY(3%)`
                elem.style.boxShadow = "none"
                elem.style.border = "1px solid gray"
                setTimeout(()=>{
                      elem.style.transform = `translateY(0%)`
                        elem.style.boxShadow = "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px";
                        elem.style.border = "none"
                },200)
             }
        })
        Black_key.forEach((elem)=>{
            
            
             if(value === elem.innerText.toLowerCase()){
         
                elem.style.transform = `translateY(-6%)`
                elem.style.boxShadow = "none"
              
                setTimeout(()=>{
                      elem.style.transform = `translateY(-10%)`
                        elem.style.boxShadow = "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px";
                       
                },200)
             }
        })


  switch (value) {
    case  "a" :
          Playaudio(white_key_audio[0])
        break;
  case  "b" :
          Playaudio(white_key_audio[1])
        break;
          case  "c" :
          Playaudio(white_key_audio[2])
        break;
        case  "d" :
          Playaudio(white_key_audio[3])
        break;
          case  "e" :
          Playaudio(white_key_audio[4])
        break;
          case  "f" :
          Playaudio(white_key_audio[5])
        break;
          case  "g" :
          Playaudio(white_key_audio[6])
        break;
          case  "h" :
          Playaudio(white_key_audio[7])
        break;
          case  "i" :
          Playaudio(white_key_audio[8])
        break;
          case  "j" :
          Playaudio(white_key_audio[9])
        break;
          case  "k" :
          Playaudio(white_key_audio[10])
        break;
          case  "l" :
          Playaudio(white_key_audio[11])
        break;
          case  "m" :
          Playaudio(Black_key_audio[0])
        break;
  case  "n" :
          Playaudio(Black_key_audio[1])
        break;
          case  "o" :
          Playaudio(Black_key_audio[2])
        break;
          case  "p" :
          Playaudio(Black_key_audio[3])
        break;
          case  "q" :
          Playaudio(Black_key_audio[4])
        break;
          case  "r" :
          Playaudio(Black_key_audio[5])
        break;
          case  "s" :
          Playaudio(Black_key_audio[6])
        break;
          case  "t" :
          Playaudio(Black_key_audio[7])
        break;
          case  "u" :
          Playaudio(Black_key_audio[8])
        break;
          case  "v" :
          Playaudio(Black_key_audio[9])
        break;
    default:
        break;
  }

    
})

function Playaudio(src){
       let audio = new Audio(src);
       audio.play()
}