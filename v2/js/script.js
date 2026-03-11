function changeBackground(){document.body.style.backgroundColor='#e8f6ff';}
function sendMessage(){alert('تم إرسال رسالتك بنجاح!');}

const btn = document.getElementById("themeToggle");

btn.onclick = function () {
document.body.classList.toggle("dark");
};

if(localStorage.getItem('dark')=='on') document.body.classList.add('dark');

document.getElementById('themeToggle').onclick=()=>{
    document.body.classList.toggle('dark');
    localStorage.setItem('dark', document.body.classList.contains('dark')?'on':'off');
}