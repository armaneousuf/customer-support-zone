import DateIcon from "../assets/DateIcon";

const priorityStyle = {
  High: "text-[#F83044]",
  Low: "text-[#02A53B]",
  Med: "text-[#FEBB0C]",
};
export default function TicketCard({ ticket, handleSelect }) {
  const { id, title, status, description, priority, customer, createdAt } =
    ticket;
  return (
    <div className="h-full">
      <div
        onClick={() => handleSelect(ticket)}
        className="flex h-full flex-col gap-3 p-5 rounded shadow-md cursor-pointer"
      >
        <div className="flex justify-between items-start gap-3">
          <h3 className="text-[18px] leading-snug">{title}</h3>
          <span
            className={`shrink-0 self-start whitespace-nowrap text-sm px-3 py-0.5 rounded-full ${
              status === "Open"
                ? " bg-[#B9F8CF] text-[#0B5E06]"
                : "bg-[#F8F3B9] text-[#9C7700]"
            }`}
          >
            {status}
          </span>
        </div>
        <p className="text-[#627382]">{description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm">
          <p>#{id}</p>
          <p className={`uppercase ${priorityStyle[priority]}`}>
            {priority} Priority
          </p>
          <p className="text-[#627382]">{customer}</p>
          <p className="flex items-center gap-2 text-[#627382]">
            <DateIcon />
            {createdAt}
          </p>
        </div>
      </div>
    </div>
  );
}
