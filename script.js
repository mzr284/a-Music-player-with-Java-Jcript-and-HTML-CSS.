let musics = [
    {
        name:'sound od wiolon and sea',
        cover: 'images/sea.jpg',
        audio: new Audio('./musics/sea.mp3')
    },
    {
        name:'sound od wiolon and sea',
        cover: 'images/sea.jpg',
        audio: new Audio('./musics/sea.mp3')
    },
    {
        name:'sound od wiolon and sea',
        cover: 'images/sea.jpg',
        audio: new Audio('./musics/sea.mp3')
    }
]

let range = document.querySelector('input')
let image = document.querySelector('img')
let title = document.querySelector('h1')
let back = document.querySelector('#back')
let stop = document.querySelector('#stop')
let next = document.querySelector('#next')

let currentMusic = 0
let audio = musics[currentMusic].audio
image.src = musics[currentMusic].cover
title.innerText = musics[currentMusic].name


audio.addEventListener('canplay', ()=>{
    range.max = audio.duration
})

audio.addEventListener('timeupdate', ()=>{
    range.value = audio.currentTime
})

range.addEventListener('input', ()=>{
    audio.currentTime = range.value
})

stop.addEventListener('click', ()=>{
    if(audio.paused){
        audio.play()
        stop.classList.replace('fa-play', 'fa-pause')
        image.style.animationPlayState = 'running'
    }else{
        audio.pause()
        stop.classList.replace('fa-pause', 'fa-play')
        image.style.animationPlayState = 'paused'
    }
})




