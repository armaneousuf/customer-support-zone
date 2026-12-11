import { use, useState } from "react";
import TicketCard from "./TicketCard";
import Vector1 from "../assets/vector1.png";
import { toast } from "react-toastify";
export default function Main({ ticketsPromise }) {
  const tickets = use(ticketsPromise);
  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);

  const handleSelect = (ticket) => {
    const alreadyAdded = [...inProgress, ...resolved].some(
      (t) => t.id === ticket.id,
    );
    if (alreadyAdded) return;
    setInProgress([...inProgress, ticket]);
    toast.info(`"${ticket.title}" added to Task Status`);
  };

  const handleComplete = (ticket) => {
    setInProgress(inProgress.filter((t) => t.id !== ticket.id));
    setResolved([...resolved, ticket]);
    toast.success(`"${ticket.title}" resolved`);
  };

  const availableTickets = tickets.filter(
    (ticket) => ![...inProgress, ...resolved].some((t) => t.id === ticket.id),
  );
  return (
    <>
      <div className="flex flex-col md:flex-row gap-5 mt-10">
        <p className="relative isolate overflow-hidden flex-1 py-12 md:py-25 text-center bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white text-2xl rounded">
          <img
            src={Vector1}
            alt=""
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          In-progress
          <span className="block mt-2 text-5xl">{inProgress.length}</span>
        </p>
        <p className="relative isolate overflow-hidden flex-1 py-12 md:py-25 text-center text-2xl bg-linear-to-r from-[#3AB76D] to-[#00817A] text-white rounded">
          <img
            src={Vector1}
            alt=""
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          Resolved
          <span className="block mt-2 text-5xl">{resolved.length}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] lg:grid-cols-[3fr_1fr] gap-8 mt-10 p-4">
        <div>
          <h2 className="text-2xl mb-4">Customer Tickets</h2>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {availableTickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                handleSelect={handleSelect}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl">Task Status</h2>
            {inProgress.length === 0 ? (
              <p>Select a ticket to add to Task Status</p>
            ) : (
              inProgress.map((ticket) => (
                <div key={ticket.id} className="p-4 rounded shadow-md">
                  <h3>{ticket.title}</h3>
                  <button
                    onClick={() => handleComplete(ticket)}
                    className="mt-3 w-full py-2 rounded bg-[#02A53B] text-white cursor-pointer"
                  >
                    Complete
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl">Resolved Task</h2>
            {resolved.length === 0 ? (
              <p>No resolved tasks yet.</p>
            ) : (
              resolved.map((ticket) => <p key={ticket.id}>{ticket.title}</p>)
            )}
          </div>
        </div>
      </div>
    </>
  );
}
