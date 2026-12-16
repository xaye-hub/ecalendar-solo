import {useState, useEffect} from 'react'

function formatLocalDate(date){
    if(!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2,'0');
    const day= String(date.getDate()).padStart(2,'0');
    return `${year}-${month}-${day}`;
}

export default function AddEventModal({isOpen, onClose, onSave, selectedDate, editingEvent}){

    const [title, setTitle] = useState('');
    const [date, setDate] = useState(() => formatLocalDate(selectedDate || new Date()));
    const [startTime, setStartTime] = useState('09:00');
    const [endTime, setEndTime] = useState('10:00');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    useEffect(() =>{
        if(!isOpen) return;
        if(editingEvent){
            setTitle(editingEvent.title || '');
            setDate(editingEvent.date || formatLocalDate(selectedDate || new Date()));
            setStartTime(editingEvent.startTime || '09:00');
            setEndTime(editingEvent.endTime || '10:00');
            setDescription(editingEvent.description || '');
        }else{
            setTitle('');
            setDate(formatLocalDate(selectedDate || new Date()));
            setStartTime('09:00');
            setEndTime('10:00');
            setDescription('');
        }
        setError('');
    }, [isOpen,editingEvent,selectedDate]);

    if(!isOpen) return null;

    function handleSubmit(e){
        e.preventDefault();
        if(!title.trim()){
            setError('Please enter an Event Title.');
            return;
        }
        if(!date){
            setError('Please select an event date')
            return;
        }
        if(startTime && endTime && endTime <= startTime){
            setError('Ending Time cant come before Starting Time or be equal.');
            return;
        }
        onSave({
            id: editingEvent ? editingEvent.id : crypto.randomUUID(),
            title:title.trim(),
            date,
            startTime,
            endTime,
            description:description.trim(),
        });
        onClose();
    }
    return(
        <div
        className='fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 sm:p-4' 
        onClick={onClose}>
            
            <div 
            role='dialog'
            aria-modal='true'
            aria-labelledby='add-event-modal-title'
            className='max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6'
            onClick={(e)=> e.stopPropagation()}>
                
                <div className='mb-4 flex items-center justify-between border-b border-gray-100 pb-3 '>
                    <h2 
                    id='add-event-modal-title'
                    className='text-lg font-semibold text-gray-900 sm:text-xl'>
                        {editingEvent ? 'Edit Event' : 'Add Event'}
                    </h2>
                    <button
                    type='button'
                    onClick={onClose}
                    aria-label='Close modal'
                    className='rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600'
                    >X
                    </button>
                </div>
                <form 
                onSubmit={handleSubmit} className='space-y-4'>
                    {error && (
                        <p
                        role="alert"
                        className='rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600'
                        >{error}</p>
                    )}
                    <div>
                        <label
                        htmlFor='event-title'
                        className='mb-1 block text-sm font-medium text-gray-700'
                        >
                        Title *
                        </label>
                        <input
                        id='event-title'
                        type='text'
                        value={title}
                        onChange={((e)=> setTitle(e.target.value))}
                        placeholder='Enter Title of Event'
                        className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:outline-none'
                        />
                    </div>


                    <div>
                        <label
                        htmlFor='event-date'
                        className='mb-1 block text-sm font-medium text-gray-700'
                        >
                        Date *
                        </label>
                        <input
                        id='event-date'
                        type='date'
                        value={date}
                        onChange={((e)=> setDate(e.target.value))}
                       
                        className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:outline-none'
                        />
                    </div>


                    <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                        <div>
                        <label
                        htmlFor='event-start-time'
                        className='mb-1 block text-sm font-medium text-gray-700'
                        >
                        Start Time
                        </label>
                        <input
                        id='event-start-time'
                        type='time'
                        value={startTime}
                        onChange={((e)=> setStartTime(e.target.value))}
                       
                        className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:outline-none'
                        />
                    </div>

                  
                    <div>
                        <label
                        htmlFor='event-end-time'
                        className='mb-1 block text-sm font-medium text-gray-700'
                        >
                        End Time
                        </label>
                        <input
                        id='event-end-time'
                        type='time'
                        value={endTime}
                        onChange={((e)=> setEndTime(e.target.value))}
                        
                        className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:outline-none'
                        />
                    </div>
                    </div>


                    <div>
                        <label
                        htmlFor='event-description'
                        className='mb-1 block text-sm font-medium text-gray-700'
                        >
                        Description
                        </label>
                        <textarea
                        id='event-description'
                        rows={3}                        
                        value={description}
                        onChange={((e)=> setDescription(e.target.value))}
                        placeholder='Describe the Event'
                        className='w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:outline-none'
                        />
                    </div>

                    <div className='flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end'>
                        <button
                        type='button'
                        onClick={onClose}
                        className='w-full rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 sm:w-auto'
                        >
                            Cancel
                        </button>
                        <button
                        type='submit'
                        className='w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:w-auto'
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}