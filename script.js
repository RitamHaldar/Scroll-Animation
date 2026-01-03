
const canvas=document.querySelector("canvas");
const context=canvas.getContext("2d");
let frame={
    currentindex:0,
    maxindex:382
};
let image=[];
let imageloaded=0;
function preload(){
    for(let i=1;i<=frame.maxindex;i++){
        const img= new Image();
        img.src=`./Frames/frame_${i.toString().padStart(4,"0")}.jpeg`;
        img.onload=()=>{
            imageloaded++;
            if(imageloaded===frame.maxindex){
                loadimage(frame.currentindex);
                animation();
            }
        }
        image.push(img);
    }
}
function loadimage(index) {
    if (index >= 0 && index < frame.maxindex) {
        const img = image[index];
        canvas.height = window.innerHeight;
        canvas.width = window.innerWidth;
        let scaleX = canvas.width / img.width;
        let scaleY = canvas.height / img.height;
        let scale = Math.max(scaleX, scaleY);
        let newheight = img.height * scale;
        let newwidth = img.width * scale;
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.drawImage(img, (canvas.width - newwidth) / 2, (canvas.height - newheight) / 2, newwidth, newheight);
        frame.currentindex = index;
    }

}
function animation(){
    let timeline1=gsap.timeline({
        scrollTrigger :{
            trigger:".parent",
            start:"top top",
            scrub:1,
            markers:true,
        }
    })
    timeline1.to(frame,{
        currentindex: frame.maxindex -1,
        onUpdate : function(){
            loadimage(Math.floor(frame.currentindex));
        }
    })
}
preload();