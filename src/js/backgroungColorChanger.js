const colors = document.getElementById('colors');

colors.addEventListener('click', (e)=>{
    // console.log(e.target);
    const color = e.target;
    document.querySelector('body').style.backgroundColor = color.id;
});