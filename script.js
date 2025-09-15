let musics = [
    {
        name:'sound of wiolon and sea',
        cover: 'images/sea.jpg',
        audio: new Audio('./musics/sea.mp3')
    },
    {
        name:'sound of birds in jungle',
        cover: 'images/jungle.jpg',
        audio: new Audio('./musics/jungle2.mp3')
    },
    {
        name:'sound of river and flute',
        cover: 'images/river.jpg',
        audio: new Audio('./musics/rood.mp3')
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

next.addEventListener('click', ()=>{
    changeMusic('next')
})

back.addEventListener('click', ()=>{
    changeMusic('before')
})

function changeMusic(state){
    audio.pause()
    range.value = 0
    stop.classList = 'fas fa-play'
    image.style.animationPlayState = 'paused'
    audio.currentTime = 0
    if(state=='next'){
        currentMusic = (currentMusic + 1) % 3
    }else{
        if(currentMusic == 0){
            currentMusic = 2
        }else{
            currentMusic -= 1
        }
    }
    audio = musics[currentMusic].audio
    image.src = musics[currentMusic].cover
    title.innerText = musics[currentMusic].name
}