// CalendarHeader component
export default function CalendarHeader({  currentDate,  onPrevMonth,  onNextMonth, onToday}){
   
    const year= currentDate.getFullYear();
    const month= currentDate.getMonth();
    const prevMonth = new Date (year,month - 1, 1).toLocaleDateString('en-US',{
        month:'long',
    }) ;

    //const prevMonthShort = new Date (year,month - 1, 1).toLocaleDateString('en-US',{
    //    month:'short',
   // }) ;

    const currentMonth = currentDate.toLocaleDateString('en-US',{
        month:'long',
    }) ;

    const nextMonth = new Date (year,month + 1, 1).toLocaleDateString('en-US',{
        month:'long',
    }) ;

   // const nextMonthShort = new Date (year,month + 1, 1).toLocaleDateString('en-US',{
    //    month:'short',
    //}) ;    
    
    return(
        <header className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 mb-3">
            <div className='flex items-center justify-between'>
                <h1 className="text-base sm:text-lg font-bold text-gray-900 ">eCalendar </h1>
                <span className="text-xs sm:text-sm font-semibold text-gray-500">{year}</span>
            </div>

            <div className='flex items-center justify-between mt-3 gap-2'>
            <span className='text-xs sm:text-sm text-gray-400 truncate'
            >{prevMonth}
            </span>
            <h2 className='text-base sm:text-xl md:text-2xl font-bold uppercase text-gray-900 text-center'>
                {currentMonth}
            </h2>
            <span className='text-xs sm:text-sm text-gray-400 truncate'
            >{nextMonth}
            </span>
            </div>
            <div className='flex items-center justify-between mt-3'>
                <button className='px-3 py-1.5 rounded text-sm sm:text-base font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors cursor-pointer'
                type='button'
                aria-label={`Previous month (${prevMonth})` }
                onClick={onPrevMonth}>&lt;
                </button>
                <button className='text-xs font-medium px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors cursor-pointer'
                type='button'
            onClick={onToday}>Today
                </button>
                <button className='px-3 py-1.5 rounded text-sm sm:text-base font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors cursor-pointer'
                type='button'
                aria-label={`Next month (${nextMonth})`}
                onClick={onNextMonth}>&gt;
                </button>
            </div>
           
        </header>
    )

 }