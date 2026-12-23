import { useState, useEffect } from "react";

import CalendarHeader from './components/CalendarHeader';
import CalendarGrid from './components/CalendarGrid';
import EventPanel from './components/EventPanel';
import AddEventModal from './components/AddEventModal'

const STORAGE_KEY = 'ecalendar_demo_events_holder';

function formattDateWithOffset(dayOffSet=0){
    const date=new Date();
    date.setDate(date.getDate()+dayOffSet)
    const year =date.getFullYear();
    const month =String(date.getMonth() + 1).padStart(2,'0');
    const day = String(date.getDate()).padStart(2,'0');
    return `${year}-${month}-${day}`;

}
function getInitialEvents(){
    const saved = localStorage.getItem(STORAGE_KEY);

    if(saved){
        try{
            const parsed =JSON.parse(saved);
            if(Array.isArray(parsed)){
                return parsed;
            }
        } catch{
         // Fall back if stored data is invalid
        }
    }
    return [
        {
            id:'demo-func-1',
            title:'Corporate Buffet Lunch (45 Pax)',
            date:formattDateWithOffset(0),
            startTime:'11:30',
            endTime:'14:30',
            description:'Main dining hall setup. Menu: 3-course buffet with vegetarian & gluten-free stations. Kitchen prep starts at 0830.',
        },
        {
            id:'demo-func-2',
            title:'Private Anniversary Dinner',
            date:formattDateWithOffset(4),
            startTime:'18:00',
            endTime:'22:30',
            description:'Garden terrace reserved for 30 guests. Plated dinner service, welcome drinks on arrival, and custom cake plating.',
        },
        {
            id:'demo-func-3',
            title:'Weekend Wedding Reception Tasting',
            date:formattDateWithOffset(10),
            startTime:'14:00',
            endTime:'16:00',
            description:'Menu and wine pairing tasting for bride, groom and 4 family members. Head Chef and Floor Supervisor to attend.',
        },
    ];
}

export default function App(){
    const [currentDate, setCurrentDate] = useState(()=>new Date());
    const [selectedDate, setSelectedDate] = useState(()=> new Date());
    const [events, setEvents] = useState(getInitialEvents);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);

    useEffect(()=>{
        localStorage.setItem(STORAGE_KEY, JSON.stringify(events));

    }, [events]);

    const handlePrevMonth=()=>{
        setCurrentDate((prev)=> new Date(prev.getFullYear(), prev.getMonth()-1,1));

    }

    const handleNextMonth=()=>{
        setCurrentDate((prev)=> new Date(prev.getFullYear(), prev.getMonth()+1,1));

    }

    const handleToday=()=>{
        const today = new Date();
        setCurrentDate(today);
        setSelectedDate(today);
    }

    const handleSelectDate=(date)=>{
        setSelectedDate(date);
        if(date.getMonth() !== currentDate.getMonth() || date.getFullYear() !== currentDate.getFullYear()){
            setCurrentDate(new Date(date.getFullYear(),date.getMonth(),1));
        };
    }

    const handleOpenAddModal=()=>{
        setEditingEvent(null);
        setIsModalOpen(true);
    }

    const handleOpenEditModal=(event)=>{
        setEditingEvent(event);
        setIsModalOpen(true);
    }

    const handleCloseModal=()=>{
        setIsModalOpen(false);
        setEditingEvent(null);
    }

    const handleSaveEvent=(eventData)=>{
        if(editingEvent){
            setEvents((prev)=>
            prev.map((ev)=> (ev.id === editingEvent.id ? { ...eventData, id:editingEvent.id } : ev ))
        );
        }else{
            const newEvent = {
                ...eventData,
                id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), 
            };
            setEvents((prev)=> [...prev, newEvent]);
        }
        handleCloseModal();
    }

    const handleDeleteEvent=(eventId)=> {
        setEvents((prev)=>prev.filter((ev)=> ev.id !== eventId));
    };

    return (
        <div className='min-h-screen bg-slate-50 text-slate-900 flex flex-col'>
            <CalendarHeader
            currentDate={currentDate}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
            onToday={handleToday}
             />

              <main className='flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6'>
            <section className='lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-4'>
                <CalendarGrid
                currentDate={currentDate}
                selectedDate={selectedDate}
                events={events}
                onSelectDate={handleSelectDate}
                />
                 </section>

                <aside className='lg:col-span-1 bg-white rounded-xl shadow-sm border border-slate-200 p-4'>
                    <EventPanel
                    selectedDate={selectedDate}
                    events={events}
                    onAddEvent={handleOpenAddModal}
                    onEditEvent={handleOpenEditModal}
                    onDeleteEvent={handleDeleteEvent}
                    />

                </aside>           
        </main>
        <AddEventModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveEvent}
        selectedDate={selectedDate}
        editingEvent={editingEvent}/>

        </div>

       
    )



}