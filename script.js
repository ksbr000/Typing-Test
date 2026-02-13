const textArea = document.querySelector("textarea");
const testContainer = document.querySelector(".test-container");
var p = testContainer.querySelector("#userInput");
var testText = testContainer.querySelector("p");
const buttonSet = document.querySelector(".test-type").querySelectorAll("button");
const timeSet = document.querySelector(".time").querySelectorAll("button");
const wordSet = document.querySelector(".words").querySelectorAll("button");
const wordOptions = document.querySelector(".words");
const timeOptions = document.querySelector(".time");
const modalContainer = document.querySelector(".modal-container");
const overlay = document.querySelector(".overlay");
const error = document.querySelector(".error");
var a = [""];
var b =[""];
var set = new Set();
var flag = false;
var timer = document.querySelector(".test-type-toolbar").querySelector("p");
var MyInterval = null;
const str = `Nostalgia, what a funny feelin'
I feel depleted from feelings I've been revealin'
It's do or die, I'm not goin' willing
But when it's time, wrap in white linen
I rap this, I say it for my sanity
Whatever the calamity, I did this for myself
Fuck all of your fantasies
You're a snake, fell off the ladder
I prefer speakin' in analogies
I've had enough of all this wet
And I can't trust that you're my family
I don't know what's next
The brain dead that I never miss
My brain lives with the cannabis
Can I resist the dark abyss?
Leave a mark on this with no start, just exist
My mind's in a prism shape
And in timws like a prison state
There's no right that I feel of late
There's no light if my view's at stake
And which life should I choose to take?
What's left, is it room or space?
There are rumours we have to face
I prefer sooner than after late
I seen actors after BAFTA's be more straight
I mean down the barrel
I hear 'em sing, it's the same carol
They're tryna sprint in a long run, Mo Farah
They're tryna fix when it's long gone, don't bother
There's no other, the thought shudders through most lovers
I wanna bed you, but still sleep is death's cousin
So two weeks is now four dozen
Years that pass by, can't press no rewind
We don't define each other
Stand on your own, be a pillar
Lay on my pillow
Ain't fairly new to each other
Call you my lover, drinks to my liver
I cried now a river full of tears
Breeze outside my window turned to color
Know that I will see the sun again
Leaves have turned into a tint of orange
Answers that will lie inside myself
We can't control all the outcomes
Let go of the reins, ride the rhythm
Doubled my vision
Ain't fairly new to this feeling
Searchin' for meaning, still don't believe it
Stopped at the ceiling, all these years
No two people are the same
Stand beside you, but just far enough away
Last night we were drinking
Tried to think away the pain
Made that age-old mistake
Tried to disconnect my body
From my soul, from my soul
See, I feel alright already on my own
Can you let me be
Intoxicated on my own?
Do I need to answer
Or right my wrongs?
Am I home if I don't know this place
And I've been feeling alienated
On my spaceship alone
Say goodbye to the past
Leave it all with a laugh
'Cause you always was right all along
Know my reasons for the pain
But if you brought it in front of me
I know I'd do it all again
Call them beer can gains
I know from all the years
That my feelings nеver change
Did the winds make the noise of change?
Can the wings on your skin help you fly away?
'Cause it's always raining
And the clouds are always grey when you're away`
const db = str.replaceAll(",", "").replaceAll("\n"," ").replaceAll("'","").split(" ");
console.log(db);


// or so it seems Concrete kisses on my face and forehead
// From where I fell last night on the street
var j = 0;
var mistakes = 0;

var seconds = 0;

textArea.addEventListener("keydown", (e) => 
{
    if(j < b[0].length)
    {
        if(!isAlphabet(e.key))
        {
            // errorHandler("charError",e)
        }
        else if(isAlphabet(e.key))
        {
            if(e.key == "Backspace")
            {
               if(a[0].charAt(a[0].length - 1) == ">")
               {
                 j--;
                a[0] = a[0].slice(0,-14);
                p.innerHTML = a[0];
               }
               else
               {
                j--;
                a[0] = a[0].slice(0,-1);
                p.innerHTML = a[0];
               }

            }
        
            else if(e.key == b[0][j])
            {
                
                a[0] = a[0]+ e.key;
                j++;
                p.innerHTML = a[0];
            }
            
            else
            {
                mistakes++;
                a[0] = a[0]+`<span>${b[0][j]}</span>`;
                p.innerHTML = a[0].replace("'", "");
                j++;
            }
        }
    }
})

function disableKeyboard()
{
    document.addEventListener('keydown', (event) =>
    {
        event.preventDefault();
        false;
    })
}


function isAlphabet(letter)
{
    if(letter == "Backspace")
        return true;
 return letter.length == 1;
}

function showResult(type, parameter)
{
  
    var wpm;
    var accuracy;
    if(type == "words")
    {
        console.log(parameter);
        parameter = parseInt(parameter);
        console.log(parameter);

        wpm = ((p.textContent.length)/5)/(parameter/60);
    }
    else 
    {
        console.log("console timer hit");
         if(parameter == "15s")
         {
            console.log(((p.textContent.length)/5)/0.25,"WPM");
            wpm = ((p.textContent.length)/5)/0.25;
         }
         else if(parameter == "30s")
         {
            console.log(((p.textContent.length)/5)/0.50,"WPM");
            wpm = ((p.textContent.length)/5)/0.50;

         }
         else if(parameter == "1m")
         {
            console.log(((p.textContent.length)/5)/1,"WPM");
            wpm = ((p.textContent.length)/5)/1;

         }
    }
   
    wpm = parseInt(wpm);
    modalContainer.querySelector(".wpm").querySelectorAll("p")[0].textContent = wpm;
    accuracy = parseInt(parseInt((1 - mistakes/p.textContent.length)*100));
    // if(mistakes == 0)
    //     accuracy = "100%";
    modalContainer.querySelector(".accuracy").querySelectorAll("p")[0].textContent = accuracy+ "%";
    openModal();
    stopTimer();
}

overlay.addEventListener("click", () => 
{
    closeModal();
})

function restart()
{
    
    p.textContent = "";
    p.innerHTML = "";
    textArea.value = "";
    j = 0;
    a[0] = "";
    b[0] = "";
    mistakes = 0;
    set.clear();
    error.textContent = "";
    textArea.focus();
    stopTimer();
    generateTest();
    if(getActive() == "time")
        startTimer();
    else if(getActive() == "words")
        wordTimer();
    // startTimer();
}
function closeModal()
{
    p.textContent = "";
    b[0] = "";
    textArea.value = "";
    testText.textContent = "";
    overlay.style.display = "none";
    modalContainer.style.display = "none";

}
function openModal()
{
    overlay.style.display = "block";
    modalContainer.style.display = "flex";
}


function getActive()
{
    var result;
    buttonSet.forEach(button => {
        if(button.classList.contains("active"))
            result = button.id;
    });
    return result;
}

function getActiveTimeOption()
{
    var result;
    timeSet.forEach(time => 
    {
        if(time.classList.contains("active"))
            result = time.id;
    }
    )
    return result;
}

function getActiveWordOption()
{
    var result;
    wordSet.forEach(word => 
    {
        if(word.classList.contains("active"))
            result = word.id;
    }
    )
    return result;
}
buttonSet.forEach(button => 
{
    button.addEventListener("click", (event) => 
    {
       radioButton("button",event);
        updateOptions(event.target.id);
    });
})

timeSet.forEach(button => 
{
    button.addEventListener("click", (event) => 
    {
       radioButton("time", event);
     
    });
})

wordSet.forEach(button => 
{
    button.addEventListener("click", (event) => 
    {
       radioButton("words", event);
    });
})


function radioButton(type, event)
{
    event.target.classList.add("active");
    var selected_id = event.target.id;
        if(type == "button")
        {
             buttonSet.forEach(btn => 
        {
            if(btn.id != selected_id)
                btn.classList.remove("active");
        }
        )
        }
        else if(type == "time")
        {
             timeSet.forEach(btn => 
            {
                if(btn.id != selected_id)
                {
                    btn.classList.remove("active");
                }
            }
        )
        }
        else if(type == "words")
        {
             wordSet.forEach(btn => 
        {
            if(btn.id != selected_id)
                btn.classList.remove("active");
        }
        )
        }
       
}

function updateOptions(type)
{
    if(type == "words")
    {
        wordOptions.style.display = "block";
        timeOptions.style.display = "none";
    }
    else
    {
        
        wordOptions.style.display = "none";
        timeOptions.style.display = "block";
    }
}


function getOptions()
{
    var result;
    const activeType = getActive();
    if(activeType == "time")
        result = getActiveTimeOption();
    else
        result = getActiveWordOption();
    return result;

}


function generateTest()
{
    selected_type = getActive();
    var activeType = getActive();
    if(activeType == "time")
    {
        var n;
        let timeOption = getActiveTimeOption();
        if(timeOption == undefined)
        {
           error.textContent = "Select Time!";
        }
        else
        {
            n = 100;
            prev = 0;
            while(n!=0)
            {
            let index = generateIndex();
            while(prev == index || set.has(db[index]))
            {
                index = generateIndex();
            }
            prev = index;
            set.add(db[index]);
            b[0] = b[0]+ db[index]+" ";
            n--;
            }
            testText.textContent = b[0];

        }
    }
    else if(activeType == "words")
    {
        let n = getActiveWordOption();
        if(n == undefined)
        {
           error.textContent = "Select Word count!";
        }
        else
        {
          prev = 0;
        while(n!=0)
        {
        let index = generateIndex();
        while(prev == index || set.has(db[index]))
        {
            index = generateIndex();
        }
        prev = index;
        set.add(db[index]);
        b[0] = b[0]+ db[index]+" ";
        n--;
    }
    testText.textContent = b[0];
    }
    }
   
}


function generateIndex()
{
    return  Math.floor(Math.random() * ((db.length-1) - 0 + 1)) + 0;
}

function startTimer()
{
    var n;
    selected_time = getActiveTimeOption();
    if(selected_time == "15s")
        n = 15;
    else if(selected_time == "30s")
        n = 30;
    else if(selected_time == "1m")
        n = 60;
    MyInterval = setInterval(()=>
    {   
        timer.textContent = n;
        n--;
        if(n == 0)
        {
            showResult("time",selected_time);
            stopTimer();
        }
    }, 1000)
}

function wordTimer()
{ var n = 0;
   MyInterval = setInterval(() =>{
        n++;
        timer.textContent = n;
        if(j >b[0].length - 1)
        {
            showResult("words", n);
            stopTimer();
        }
    },1000);
}


function stopTimer()
{
    clearInterval(MyInterval);
    MyInterval = null;
    timer.textContent = "0";

}
