const buttons = document.querySelectorAll('.button')
const body = document.querySelector('body')

buttons.forEach(function(button)

{

    button.addEventListener('click',function(e)
{

if(e.target.id === 'Orange'){
body.style.background=e.target.id;

}

if(e.target.id === 'White'){
body.style.background=e.target.id;

}

if(e.target.id === 'Green'){
body.style.background=e.target.id;

}

if(e.target.id === 'Blue'){
body.style.background=e.target.id;

}


});
}



)