// CalendarHeader component
export default function CalendarHeader({  currentDate,  onPrevMonth,  onNextMonth, onToday}){
   
    const year= currentDate.getFullYear();
    const month= currentDate.getMonth();
    const prevMonth = new Date (year,month - 1, 1).toLocaleDateString('en-US',{
        month:'long',
    }) ;

    const currentMonth = currentDate.toLocaleDateString('en-US',{
        month:'long',
    }) ;

    const nextMonth = new Date (year,month + 1, 1).toLocaleDateString('en-US',{
        month:'long',
    }) ;

    
    
    return(
        <header>
            <div className='flex items-center justify-between'>
                <h1>eCalendar </h1>
                <span>{year}</span>
            </div>

            <div className='flex items-center justify-between mt-3'>

            <span className='text-sm text-slate-400'
            >{prevMonth}
            </span>
            <h2 className='text-xl font-bold uppercase text-slate-800'>
                {currentMonth}
            </h2>
            <span className='text-sm text-slate-400'
            >{nextMonth}
            </span>
            </div>
            <div className='flex items-center justify-between mt-3'>
                <button className='text-sm text-slate-400'
                type='button'
                onClick={onPrevMonth}>&lt;
                </button>
                <button className='text-xs font-medium px-2.5 py-1 bg-indigo-600 text-white rounded'
                type='button'
            onClick={onToday}>Today
                </button>
                <button className='text-sm text-slate-400'
                type='button'
                onClick={onNextMonth}>&gt;
                </button>
            </div>
           
        </header>
    )

 }