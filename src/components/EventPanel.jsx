import {useState, useEffect} from 'react'

//these 2 functions are outside because they dont need props or state . so there is no need for re rendering
 const formatLocalDate=(date)=>{//formatting the selected date objecct to yyyy-mm-dd local time
        if(!date) return '';
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2,'0');
        const day = String(date.getDate()).padStart(2,'0');
        return `${year}-${month}-${day}`

    }
const formatTimeRange=(event)=> {//bulding a time string without a dangling dash in cash only one time is set
        const start = event.startTime || event.time || '';
        const end =event.endTime || '';
        if(start && end ) return `${start}-${end}`;
        return start || end || '';
    }

export default function EventPanel({selectedDate,events=[],onAddEvent,onEditEvent,onDeleteEvent}){
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);

   
    // formatted date for a readable header e.g Tuesday Dec 15 2026
    const formattedHeaderDate=selectedDate ? selectedDate.toLocaleDateString('en-US',{
        weekday:'long',
        month:'short',
        day:'numeric',
        year:'numeric',
    }) : 'No Date Was Selected'

    const selectedDateString = formatLocalDate(selectedDate);

    useEffect(()=>{//to clear any open delete prompt if user clicks on another date before confirming 
        setConfirmDeleteId(null);
    }, [selectedDate])

    //filterring events for the currently selected date and arranging the events chronologically using time
    const dailyEvents = events.filter((event)=>
        event.date === selectedDateString).sort((a,b)=>(a.startTime ||a.time || '').localeCompare(b.startTime || b.time || ''));

    

    const handleConfirmDelete=(eventId)=>{//function to prevent accidental deletions without using window.confirm
        if(onDeleteEvent){
            onDeleteEvent(eventId);
        }
        setConfirmDeleteId(null);
    }    

    return(
        <aside aria-label='selected day schedule'
               className='flex flex-col h-full bg-white border border-slate-200 rounded-xl shadow-sm p-3.5 sm:p-5 '>

            <div className='flex flex-wrap items-center justify-between gap-2 sm:gap-4 pb-4 border-b border-slate-200'>
                <div>
                    <h2 className='text-lg font-semibold text-slate-900 '>Schedule</h2>
                    <p className='text-sm text-slate-500 mt-0.5'>{formattedHeaderDate}</p>
                </div>

               
            </div>

            <div className='flex-1 mt-4 overflow-y-auto'>
                {dailyEvents.length === 0 ? (
                    <div className='flex flex-col items-center justify-center text-center  py-12 px-4 bg-slate-50  border border-dashed border-slate-200 rounded-lg'>
                        
                        <p className='text-sm text-slate-500  mb-4  '>No events scheduled for this day                            
                        </p>

                        <button
                        className='px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50  border border-blue-200 rounded-lg hover:bg-blue-100   transition-colors  disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer'
                        type='button'
                        disabled={!selectedDate}
                        onClick={onAddEvent}>
                            + Add Event
                        </button>
                    </div>
                ) : (
                    <ul className='space-y-3'>

                        {dailyEvents.map((event) => {
                            const timeRange = formatTimeRange(event);
                            const isConfirming = confirmDeleteId === event.id;

                            return (
                                <li className='flex flex-col sm:flex-row sm:items-start justify-between gap-3 p-3 sm:p-4 bg-slate-50  border border-slate-200 rounded-lg  hover:border-slate-300 transition-colors'
                                key={event.id}
                                >

                                    <div className='flex items-start gap-3 min-w-0 flex-1'>{/*adding the vertical divider*/}
                                        {selectedDate && (
                                            <span
                                            className='shrink-0 pr-3 border-r border-slate-300 text-lg font-bold text-blue-600'
                                            >{selectedDate.getDate()}</span>
                                        )}
                                   

                                    <div className='min-w-0 flex-1'>
                                        {timeRange && (
                                            <span className='inline-block text-xs font-medium text-blue-700 bg-blue-200 px-2 py-0.5 rounded mb-1.5'>
                                                {timeRange}
                                            </span>
                                        )}
                                        <h3 className='text-base font-semibold text-slate-900 break-words'>
                                            {event.title}
                                        </h3>
                                        {event.description && (
                                            <p className='text-sm text-slate-600 mt-1 break-words'>{event.description}
                                            </p>
                                        )}
                                    </div>
                                    </div>

                                    <div className='flex items-center gap-2 shrink-0 self-end sm:self-start'>
                                        {isConfirming ? (
                                            <>
                                            <button
                                            className='px-3 py-1.5 text-xs font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors cursor-pointer'
                                            type='button'
                                            onClick={() => handleConfirmDelete(event.id)}
                                            aria-label={`Confirm delete ${event.title}`}>
                                                Confirm
                                            </button>
                                            <button
                                            className='px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 transition-colors cursor-pointer'
                                            type='button'
                                            onClick={()=>setConfirmDeleteId(null)}
                                            aria-label={`Cancel delete ${event.title}`}>
                                                Cancel
                                            </button>
                                            </>
                                        ) : (
                                            <>
                                            {onEditEvent && (
                                                <button
                                                className='px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 transition-colors cursor-pointer'
                                                type='button'
                                                onClick={()=>{
                                                    setConfirmDeleteId(null);
                                                    onEditEvent(event);
                                                }}
                                                aria-label={`Edit ${event.title}`}
                                                >
                                                    Edit
                                                </button>
                                            )}
                                            {onDeleteEvent && (
                                                <button
                                                className='px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-md hover:bg-red-100 focus:outline-none  focus:ring-2  focus:ring-red-500 transition-colors cursor-pointer'
                                                type='button'
                                                onClick={()=>setConfirmDeleteId(event.id)}
                                                aria-label={`Delete ${event.title}`}
                                                >
                                                    Delete
                                                </button>
                                            )}
                                            </>
                                        )}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
                <div className='pt-4 mt-4 border-t border-slate-200'>
                    <button className='w-full disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-colors '
                     type='button'
                     disabled={!selectedDate}
                     onClick={onAddEvent}
                     >
                        + Add Event
                    </button>
                </div>
        </aside>
    )
}