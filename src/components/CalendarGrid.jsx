const DAYS_OF_WEEK = ['SUN','MON','TUE','WED','THU','FRI','SAT'];//defines constant array of weekdays ooutside component to prevent recreation on every render

//the helper function below checks if 2 Date objects fall on the same day, month or year ignoring seconds, hours or mminutes , since it does not depend on props or state , i have put it above the component to avoid being recreated on every render
const isSameDay=(d1,d2)=>{
    if(!d1 || !d2) return false;//to avoid calling .getFullYear() on null or undefined on selectedDate when app loads
    return(        
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth()  === d2.getMonth()  &&
    d1.getDate() === d2.getDate()
    )
}


function formatLocalDate(date){
    if(!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2,'0');
    const day= String(date.getDate()).padStart(2,'0');
    return `${year}-${month}-${day}`;
}

export default function CalendarGrid({currentDate,selectedDate,onSelectDate, events=[]}){//declares the component and destructures 3 props ie. the cureent date ,the selected date and the handler function to update that selection
    const year = currentDate.getFullYear();//extracts the 4 digit year of the monh being  viewd
    const month = currentDate.getMonth();// this one extracts the 0 indexed month ie.jan = 0 dec = 11
    const today = new Date();// gets the real world date so the grid can highlight it

    const firstDayOfMonth=new Date(year,month,1).getDay();// creates a date for the first of the cuurrent month and calls .getDay() returning 0 thru sunday to 6 thru saturday to show how many leading buffer cells are needed
    const daysInMonth=new Date(year,month + 1, 0).getDate();//uses the 0 day day trick on month +1 to step back one day to the last day of the current month thus giving the total  number of days 28-31
    const daysInPrevMonth=new Date(year, month, 0).getDate();//steps back one day from the first of the current month to get the last date of the previouse month

    const calendarDays=[];//initialises an empty list that will hold an object for every cell in the grid
//below loop is for the previouse month buffer days
    for(let i =  firstDayOfMonth - 1 ; i >= 0 ; i--){//counts backwards from firstDayOfMonth -1 down to 0 so that the traillling days of the previouse moth appear in ascending chronological order
    calendarDays.push({   date : new Date(year, month -1, daysInPrevMonth - i),//builds the exact Date object for each previouse month buffer day
isCurrentMonth :false,//marks the buffer cells so as to style them difffernt
}) 
    }
//this loop is for the current month days
for(let day=1; day <= daysInMonth; day++){//loops from 1 thru to the final day of the active month pushing the Date object and isCurrentMonth as true
    calendarDays.push({
        date:new Date(year,month,day),
        isCurrentMonth:true,
    });
}    
//this loop is for the folllowing month's buffer days to complete the 7 day week
const remainingCells = (7-(calendarDays.length % 7))%7; //calculates how many empty slots remain in the final week to make the final count a clean multiple of 7, the outer % 7 ensures that if the week ends cleanly on saturday then remainingCells evaluates to 0 instead of 7
for(let day=1; day <= remainingCells; day++){//the loop fills the remaining slots at the end of the last row with 1,2,3 etc and marks isCurrentMonth as false, 
    calendarDays.push({
        date: new Date(year,month + 1, day),
        isCurrentMonth:false,
    });
}

return(
    <div className='border border-gray-200 rounded-lg overflow-hidden bg-white'>
        <div className='grid grid-cols-7 bg-gray-50 border-b border-gray-200'>
            {DAYS_OF_WEEK.map((day)=>(
                <div className='py-2 text-center text-[11px] sm:text-xs font-semibold tracking-wider text-gray-500' key={day}>{day}</div>
            ))}
        </div>
        <div className='grid grid-cols-7'>
            {calendarDays.map((item) =>{
                const isToday = isSameDay(item.date, today);
                const isSelected = isSameDay(item.date, selectedDate);
                const cellDateString = formatLocalDate(item.date);//converting item.date to a string 
                const dayEvents = events.filter((event)=>event.date === cellDateString)//filtering matching events for that cell
                const formattedDate = item.date.toLocaleDateString('en-US',{
                weekday:'long',
                month:'long',
                day:'numeric',
                year:'numeric',
                })
                const eventSummary = 
                dayEvents.length > 0 
                ? `, ${dayEvents.length} ${dayEvents.length === 1 ? 'event' : 'events'}`
                : '';
                return(
                    <button
                    key={`${item.date.getFullYear()}-${item.date.getMonth() + 1}-${item.date.getDate()}`}//to give each cell a unique 'date-based key 
                    type="button"
                    onClick={() => onSelectDate(item.date)}
                    aria-label={`${formattedDate}${eventSummary}`}
                    aria-pressed={isSelected}
                    aria-current={isToday ? 'date' : undefined}
                     className={`h-14 sm:h-20 md:h-24 p-1 sm:p-2 flex flex-col items-start justify-start border-b border-r border-gray-100 min-w-0 overflow-hidden transition-colors ${
                        item.isCurrentMonth ? "bg-white text-gray-900" : "bg-gray-50 text-gray-400"
                    } ${isSelected ? "ring-2 ring-inset ring-blue-500 bg-blue-50/30" : "hover:bg-gray-50"}`}
                    >
                    <span className={`w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full text-xs sm:text-sm font-medium ${
                        isToday ? "bg-blue-600 text-white" : ""                        
                    }`}
                    >                    
                    {item.date.getDate()}
                    </span>

                    {dayEvents.length > 0 && (//to render up to 3 dots and a plus indicator if there are more than 3 so that tall lists dont overflow on small screens
                        <div
                        className='mt-1 flex items-center gap-1' aria-hidden='true'>
                            {dayEvents.slice(0,3).map((ev)=>(
                                <span
                                key={ev.id}
                                className={`h-1.5 w-1.5 rounded-full ${
                                    item.isCurrentMonth ? 'bg-blue-600' : 'bg-blue-300'
                                }`}

                                />
                            ))}
                            {dayEvents.length > 3 && (
                                <span
                                className='text-[10px] leading-none font-semibold text-blue-600'>
                                    +{dayEvents.length - 3}

                                </span>
                            )}
                        </div>
                    )}   
                    
                    </button>
                );
            })}
        </div>
    </div>
);
}