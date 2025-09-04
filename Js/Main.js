/* ======================================================================================================
=============================================   Page index   ============================================
    ======================================================================================================= */

    // Main Page
    
    // background NavBar
    document.addEventListener("scroll", () => {
        if (window.scrollY >= 20) {
            document.querySelector("nav").style.backgroundColor = "#000000c2";
        } else {
            document.querySelector("nav").style.backgroundColor = "transparent";
        }
    }); 
    
    var loop = false;
document.querySelector(".toggle").addEventListener("click", function(){    
    if (loop === false) {
        
        document.querySelector(".main_bar").style.transform = "translatex(0%)";
        loop = true;
    } else {
        document.querySelector(".main_bar").style.transform = "translatex(100%)";
        loop = false;
    }
});
// ----------------------------------------------------------------------------------------

// main video
function toggleElements() {
    if (window.innerWidth <= 500) {
        document.querySelector("#video_mobile").style.display = "block";
        document.querySelector("#menuToggle").style.display = "block";
        document.querySelector("#video_desktop").style.display = "none";
    } else {
        document.querySelector("#video_mobile").style.display = "none";
        document.querySelector("#menuToggle").style.display = "none";
        document.querySelector("#video_desktop").style.display = "block";
    }
}

toggleElements();


window.addEventListener("resize", toggleElements);




 console.log(loop);


// ----------------------------------------------------------------------------------------

// Hover All Img In section one

// One img
document.querySelector(".hover_img1 p").addEventListener("mouseenter", () => {
    document.querySelector(".hover_img1 img").style.transform = "scale(.95)"; 
});

document.querySelector(".hover_img1 p").addEventListener("mouseleave", () => {
    document.querySelector(".hover_img1 img").style.transform = "scale(1)"; 
});

// Two Img
document.querySelector(".hover_img2 p").addEventListener("mouseenter", () => {
    document.querySelector(".hover_img2 img").style.transform = "scale(.95)"; 
});

document.querySelector(".hover_img2 p").addEventListener("mouseleave", () => {
    document.querySelector(".hover_img2 img").style.transform = "scale(1)"; 
});

// Three Img
document.querySelector(".hover_img3 p").addEventListener("mouseenter", () => {
    document.querySelector(".hover_img3 img").style.transform = "scale(.95)"; 
});

document.querySelector(".hover_img3 p").addEventListener("mouseleave", () => {
    document.querySelector(".hover_img3 img").style.transform = "scale(1)"; 
});


let input_index = document.querySelector("#input_index");

    // Error message 
function showToast(message) {
  const container = document.getElementById("toastContainer");


  const oldToast = container.querySelector(".toast");
  if (oldToast) {
    oldToast.remove();
  }


  const toast = document.createElement("div");
  toast.classList.add("toast");
  toast.textContent = message;

  container.appendChild(toast);


  setTimeout(() => {
    toast.classList.add("show");
  }, 100);


  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 3000);
}


document.querySelector("#button_index").addEventListener("click" , ()=>{

    if( input_index.value == "" || input_index.value.trim() == "" ){

        showToast("This field is required");      
        return false;
        
    }else if( input_index.value.indexOf("@") == -1 || input_index.value.indexOf("@") < 3 || input_index.value.endsWith("@") || input_index.value.indexOf("@")>input_index.value.indexOf(".") || input_index.value.endsWith(".") || input_index.value.charAt(0) == " "){

        showToast("please Enter Email is Correct ");      
        return false;
        
    }else{
        
        input_index.value="";            
        showToast("Sent successfully");      
    
    }    
})


// ----------------------------------------------------------------------------------------

    /* ======================================================================================================
    =============================================   Page Login   ============================================
    ======================================================================================================= */

let email_login = document.querySelector("#email_login");
let password_login = document.querySelector("#password_login");
let login_form = document.querySelector(".from_login");